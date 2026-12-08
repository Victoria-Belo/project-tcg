import { PartialType } from "@nestjs/mapped-types";
import { CardDTO } from "./CardDTO";

export class UpdateCardDTO extends PartialType(CardDTO){}
}
