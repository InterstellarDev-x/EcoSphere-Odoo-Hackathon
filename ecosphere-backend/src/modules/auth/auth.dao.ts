import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import type { Role } from "../../constant/roles.constant.ts";

export const authDao = {
  findUserByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  findUserById(id: string) {
    return prisma.user.findUnique({ where: { id }, include: { organization: true } });
  },

  findOrganizationByCode(code: string) {
    return prisma.organization.findUnique({ where: { code } });
  },

  createOrganizationWithAdmin(input: {
    organizationName: string;
    organizationCode: string;
    name: string;
    email: string;
    passwordHash: string;
  }) {
    return prisma.$transaction(async (tx) => {
      const organization = await tx.organization.create({
        data: { name: input.organizationName, code: input.organizationCode },
      });

      const user = await tx.user.create({
        data: {
          organizationId: organization.id,
          name: input.name,
          email: input.email,
          passwordHash: input.passwordHash,
          role: "ADMIN",
        },
      });

      return { organization, user };
    });
  },

  updateLastLogin(userId: string) {
    return prisma.user.update({ where: { id: userId }, data: { lastLoginAt: new Date() } });
  },

  updatePassword(userId: string, passwordHash: string) {
    return prisma.user.update({ where: { id: userId }, data: { passwordHash } });
  },

  listUsersByOrganization(organizationId: string) {
    return prisma.user.findMany({
      where: { organizationId },
      orderBy: { createdAt: "asc" },
      omit: { passwordHash: true },
    });
  },

  findUserByIdScoped(id: string, organizationId: string) {
    return prisma.user.findFirst({ where: { id, organizationId } });
  },

  createUserInOrganization(input: {
    organizationId: string;
    name: string;
    email: string;
    passwordHash: string;
    role: Role;
    employeeId?: string;
  }) {
    return prisma.user.create({
      data: {
        organizationId: input.organizationId,
        name: input.name,
        email: input.email,
        passwordHash: input.passwordHash,
        role: input.role,
        employeeId: input.employeeId,
      },
      omit: { passwordHash: true },
    });
  },

  updateUser(id: string, data: { name?: string; role?: Role; status?: $Enums.RecordStatus }) {
    return prisma.user.update({ where: { id }, data, omit: { passwordHash: true } });
  },
};
