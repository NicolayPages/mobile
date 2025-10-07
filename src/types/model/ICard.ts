import { cardType } from "../../constants/cardType";

export interface ICard {
  id: number;
  type: keyof typeof cardType;
  num: string;
  sum: number;
}