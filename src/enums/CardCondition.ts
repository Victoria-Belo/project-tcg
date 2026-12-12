export enum CardCondition {
  M = 'M',     // Mint (Impecável, recém-saída do pacote, sem nenhum detalhe)
  NM = 'NM',   // Near Mint (Quase nova, mínimo desgaste imperceptível — padrão de carta nova)
  SP = 'SP',   // Slightly Played (Levemente jogada, pequenas marcas nas bordas)
  MP = 'MP',   // Moderately Played (Moderadamente jogada, desgastes visíveis e pequenos riscos)
  HP = 'HP',   // Heavily Played (Muito jogada, marcas fortes, dobras leves ou bordas bem gastas)
  DMG = 'DMG', // Damaged (Danificada: rasgada, amassada, molhada ou rabiscada)
}