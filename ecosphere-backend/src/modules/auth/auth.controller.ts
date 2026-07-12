import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { authService } from "./auth.service.ts";
import type {
  ChangePasswordInput,
  InviteUserInput,
  LoginInput,
  RegisterInput,
  UpdateUserInput,
} from "../../types/auth.types.ts";

export const authController = {
  async register(req: Request, res: Response) {
    const result = await authService.register(req.body as RegisterInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: result });
  },

  async login(req: Request, res: Response) {
    const result = await authService.login(req.body as LoginInput);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },

  async me(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const user = await authService.me(req.user.id);
    res.status(HTTP_STATUS.OK).json({ success: true, data: user });
  },

  async changePassword(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await authService.changePassword(req.user.id, req.body as ChangePasswordInput);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },

  async listUsers(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const users = await authService.listUsers(req.user.organizationId);
    res.status(HTTP_STATUS.OK).json({ success: true, data: users });
  },

  async inviteUser(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const user = await authService.inviteUser(req.user.organizationId, req.body as InviteUserInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: user });
  },

  async updateUser(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const user = await authService.updateUser(req.user.organizationId, req.params.id as string, req.body as UpdateUserInput);
    res.status(HTTP_STATUS.OK).json({ success: true, data: user });
  },
};
