import { useState } from 'react';
import type { Question } from '../../../types/question';
import type { ClassId } from '../../../types/player';
import type { Settings } from '../../../types/settings';
import type { SpriteState } from '../../../lib/assets';
import type { RoomPhase } from '../../../types/room';
import { useAutoAdvance } from '../../../hooks/useAutoAdvance';
import { useKeyboard } from '../../../hooks/useKeyboard';
import { LayoutEditor } from '../layout-editor';
import { BattleStage } from '../battle-stage';
import { QuestionSection } from '../question-section';
import { AnswersSection } from '../answers-section';
import { FeedbackSection } from '../feedback-section';
import { AttackSelectPanel } from '../attack-select-panel';
import { StreakCounter } from '../streak-counter';
import { ConfigFab } from '../config/config-fab';
import { ConfigModal } from '../config/config-modal';

interface Props {
  question: Question | null;
  options: string[];
  selected: string | null;
  revealed: boolean;
  correct: boolean;
  index: number;
  total: number;
  settings: Settings;
  playerAvatar: ClassId;
  enemyAvatar: ClassId;
  playerState: SpriteState;
  enemyState: SpriteState;
  backgroundIndex: number;
  playerHp: number;
  enemyHp: number;
  playerName: string;
  enemyName: string;
  onAnswer: (option: string) => void;
  onNext: () => void;
  onExit: () => void;
  isAttacker?: boolean;
  attackQuestions?: any[];
  onSelectAttack?: (index: number) => void;
  inputLocked?: boolean;
  multiPhase?: RoomPhase;
}

export function GameScreen({
  question, options, selected, revealed, correct, index, total, settings,
  playerAvatar, enemyAvatar, playerState, enemyState, backgroundIndex,
  playerHp, enemyHp, playerName, enemyName, onAnswer, onNext, onExit,
  isAttacker, attackQuestions, onSelectAttack, inputLocked = false, multiPhase
}: Props) {
  const [configOpen, setConfigOpen] = useState(false);
  const isMulti = typeof isAttacker === 'boolean';
  const showFeedback = isMulti ? revealed : !settings.autoAdvance && (!revealed || correct);

  useAutoAdvance(onNext);

  useKeyboard((key, event) => {
    if (configOpen || inputLocked) return;
    const target = document.activeElement;
    if (
      target instanceof HTMLElement &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable)
    ) {
      return;
    }
    if (key === 'Escape') {
      event.preventDefault();
      onExit();
      return;
    }
    if (revealed && !isMulti && (key === 'Enter' || key === ' ')) {
      event.preventDefault();
      onNext();
      return;
    }
    if (revealed) return;
    const n = Number(key);
    if (n >= 1 && n <= 4 && options[n - 1]) {
      onAnswer(options[n - 1]);
      return;
    }
    const letter = key.toUpperCase();
    const letterIndex = ['A', 'B', 'C', 'D'].indexOf(letter);
    if (letterIndex >= 0 && options[letterIndex]) onAnswer(options[letterIndex]);
  });

  return (
    <>
      <LayoutEditor>
        <div
          data-lay="status"
          className="battle-status"
          style={{ fontSize: `${settings.statusTextSize}px` }}
        >
          <span>
            Pregunta {index + 1} de {total}
          </span>
          <StreakCounter />
        </div>
        <BattleStage
          playerAvatar={playerAvatar}
          enemyAvatar={enemyAvatar}
          playerState={playerState}
          enemyState={enemyState}
          backgroundIndex={backgroundIndex}
          playerHp={playerHp}
          enemyHp={enemyHp}
          playerName={playerName}
          enemyName={enemyName}
        />
        {question && (!isAttacker || revealed) && <QuestionSection question={question} layoutId="question" />}
        {isAttacker && !revealed && multiPhase === 'select' && attackQuestions && onSelectAttack && (
          <AttackSelectPanel questions={attackQuestions} onSelect={onSelectAttack} />
        )}
        {!isAttacker && !revealed && question && (
          <div data-lay="answers">
            <AnswersSection
              question={question}
              options={options}
              selected={selected}
              revealed={revealed}
              onSelect={onAnswer}
            />
          </div>
        )}
        {isMulti && !revealed && (isAttacker ? multiPhase === 'answer' : multiPhase === 'select') && (
          <div className="section-subtitle" role="status">
            {isAttacker ? 'Esperando la respuesta del rival…' : 'Esperando la pregunta del rival…'}
          </div>
        )}
        {showFeedback && (
          <div data-lay="feedback">
            <FeedbackSection
              revealed={revealed}
              correct={correct}
              explanation={question?.explanation ?? ''}
              isLast={!isMulti && index + 1 >= total}
              onNext={onNext}
              allowContinue={!isMulti}
            />
          </div>
        )}
      </LayoutEditor>
      <ConfigFab onClick={() => setConfigOpen(true)} />
      <ConfigModal open={configOpen} onClose={() => setConfigOpen(false)} />
    </>
  );
}
