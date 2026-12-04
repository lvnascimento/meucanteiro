import { Condition } from "./Condition";
import { ManagementPractice } from "./ManagementPractice";

/**
 * Representa um manejo agrícola: um conjunto de práticas a serem aplicadas
 * em um determinado período do ciclo da cultura, sob certas condições.
 */
export class Management {
    // Práticas a serem executadas neste manejo (o "O QUE FAZER")
    practices: ManagementPractice[];

    // Nome do estágio de referência para o período (ex.: "emergência", "plantio")
    stageLabel: string;

    // Início do período, em dias após o estágio de referência
    startDays: string;

    // Fim do período, em dias após o estágio de referência
    endDays: string;

    // Se true, o manejo vale durante todo o ciclo e o período (startDays/endDays) é ignorado
    wholeCycle: boolean;

    // Condições em que o manejo se aplica (ex.: "solo úmido"); pode ser vazio
    conditions: Condition[];

    constructor(practices: ManagementPractice[], stageLabel: string, startDays: string, endDays: string, wholeCycle: boolean, conditions: Condition[]) {
          this.practices = practices;
          this.stageLabel = stageLabel;
          this.startDays = startDays;
          this.endDays = endDays;
          this.wholeCycle = wholeCycle;
          this.conditions = conditions;     
    }
}