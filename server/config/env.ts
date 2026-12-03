export const env = {
  port: Number(process.env.PORT ?? 3001),
  maxPlayers: Number(process.env.GAME_MAX_PLAYERS ?? 4),
  questionsPerRound: Number(process.env.GAME_QUESTIONS_PER_ROUND ?? 18),
  turnTimeout: Number(process.env.GAME_TURN_TIMEOUT ?? 0)
};