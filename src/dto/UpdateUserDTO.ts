import { PartialType } from "@nestjs/mapped-types";
import { UserDTO } from "./UserDTO";

export class UpdateUserDTO extends PartialType(UserDTO){}