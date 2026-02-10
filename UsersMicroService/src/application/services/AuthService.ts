import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../../infrastructure/database/data-source";
import { User } from "../../domain/entities/User";
import { RegisterRequest, LoginRequest, AuthResponse } from "../dtos/AuthDtos";
import { UserRole } from "../../domain/enums";

export class AuthService {
  private get userRepository() {
    return AppDataSource.getRepository(User);
  }

  async register(request: RegisterRequest): Promise<AuthResponse> {
    const existingUser = await this.userRepository.findOneBy({ email: request.email });
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    const passwordHash = await bcrypt.hash(request.password.toString(), 10);

    const user = this.userRepository.create({
      username: request.username,
      email: request.email,
      passwordHash,
      fullName: request.fullName,
      role: request.role || UserRole.Customer,
      isActive: true,
    });

    await this.userRepository.save(user);

    const token = this.generateToken(user);

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      token,
    };
  }

  async login(request: LoginRequest): Promise<AuthResponse> {
    const user = await this.userRepository.findOneBy({ email: request.email });
    if (!user || !user.isActive) {
      throw new Error("Invalid credentials");
    }

    const isPasswordValid = await bcrypt.compare(request.password.toString(), user.passwordHash);
    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }

    const token = this.generateToken(user);

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      token,
    };
  }

  private generateToken(user: User): string {
    const secret = process.env.JWT_SECRET || "default_secret";
    const expiresIn = process.env.JWT_EXPIRES_IN || "1h";

    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      secret,
      { expiresIn: expiresIn as any }
    );
  }
}
