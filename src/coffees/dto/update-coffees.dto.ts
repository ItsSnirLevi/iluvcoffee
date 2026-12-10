import { CreateCoffeesDto } from "./create-coffees.dto.js";
import { PartialType } from "@nestjs/mapped-types";

export class UpdateCoffeesDto extends PartialType(CreateCoffeesDto) {}
