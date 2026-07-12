import { AppError } from "../../utils/app-error.ts";
import { hashPassword, comparePassword } from "../../utils/password.ts";
import { signToken } from "../../utils/jwt.ts";
import { logger } from "../../config/logger.ts";
import { authDao } from "./auth.dao.ts";
import type { Role } from "../../constant/roles.constant.ts";
import type {
  AuthResult,
  ChangePasswordInput,
  InviteUserInput,
  LoginInput,
  RegisterInput,
  UpdateUserInput,
} from "../../types/auth.types.ts";

function toAuthResult(user: {
  id: string;
  name: string;
  email: string;
  role: Role;
  organizationId: string;
  employeeId: string | null;
}): AuthResult {
  const token = signToken({
    sub: user.id,
    organizationId: user.organizationId,
    role: user.role,
    employeeId: user.employeeId,
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      organizationId: user.organizationId,
      employeeId: user.employeeId,
    },
  };
}

export const authService = {
  async register(input: RegisterInput): Promise<AuthResult> {
    const [existingUser, existingOrg] = await Promise.all([
      authDao.findUserByEmail(input.email),
      authDao.findOrganizationByCode(input.organizationCode),
    ]);

    if (existingUser) {
      throw AppError.conflict("An account with this email already exists");
    }
    if (existingOrg) {
      throw AppError.conflict("An organization with this code already exists");
    }

    const passwordHash = await hashPassword(input.password);
    const { user } = await authDao.createOrganizationWithAdmin({
      organizationName: input.organizationName,
      organizationCode: input.organizationCode,
      name: input.name,
      email: input.email,
      passwordHash,
    });

    logger.info("New organization registered", { organizationId: user.organizationId, userId: user.id });
    return toAuthResult(user);
  },

  async login(input: LoginInput): Promise<AuthResult> {
    const user = await authDao.findUserByEmail(input.email);
    if (!user || user.status !== "ACTIVE") {
      throw AppError.unauthorized("Invalid email or password");
    }

    const passwordMatches = await comparePassword(input.password, user.passwordHash);
    if (!passwordMatches) {
      throw AppError.unauthorized("Invalid email or password");
    }

    await authDao.updateLastLogin(user.id);
    return toAuthResult(user);
  },

  async me(userId: string) {
    const user = await authDao.findUserById(userId);
    if (!user) {
      throw AppError.notFound("User not found");
    }
    const { passwordHash: _passwordHash, ...safeUser } = user;
    return safeUser;
  },

  async changePassword(userId: string, input: ChangePasswordInput) {
    const user = await authDao.findUserById(userId);
    if (!user) {
      throw AppError.notFound("User not found");
    }

    const matches = await comparePassword(input.currentPassword, user.passwordHash);
    if (!matches) {
      throw AppError.badRequest("Current password is incorrect");
    }

    const passwordHash = await hashPassword(input.newPassword);
    await authDao.updatePassword(userId, passwordHash);
    return { success: true };
  },

  listUsers(organizationId: string) {
    return authDao.listUsersByOrganization(organizationId);
  },

  async inviteUser(organizationId: string, input: InviteUserInput) {
    const existing = await authDao.findUserByEmail(input.email);
    if (existing) {
      throw AppError.conflict("An account with this email already exists");
    }

    const passwordHash = await hashPassword(input.password);
    return authDao.createUserInOrganization({
      organizationId,
      name: input.name,
      email: input.email,
      passwordHash,
      role: input.role,
      employeeId: input.employeeId,
    });
  },

  async updateUser(organizationId: string, userId: string, input: UpdateUserInput) {
    const user = await authDao.findUserByIdScoped(userId, organizationId);
    if (!user) {
      throw AppError.notFound("User not found");
    }
    return authDao.updateUser(userId, input);
  },
};
