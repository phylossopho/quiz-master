import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/layout/header';
import { Footer } from './components/layout/footer';
import { MenuScreen } from './components/game/screens/menu-screen';
import { WelcomeScreen } from './components/game/screens/welcome-screen';
import { LibraryScreen } from './components/game/library/library-screen';
import { TestSelectScreen } from './components/game/screens/test-select-screen';
import { LevelScreen } from './components/game/screens/level-screen';
import { CharacterScreen } from './components/game/screens/character-screen';
import { LobbyScreen } from './components/game/screens/lobby-screen';
import { GameScreen } from './components/game/screens/game-screen';
import { FirstAttackAnimation } from './components/game/first-attack-animation';
import { ResultsScreen } from './components/game/screens/results-screen';
import { GeneralConfigFab } from './components/game/general-config/general-config-fab';
import { GeneralConfigModal } from './components/game/general-config/general-config-modal';
import { NavigationBar } from './components/game/navigation-bar';
import { HelpFab } from './components/game/help-fab';
import { HelpModal } from './components/game/help-modal';
import { ExitConfirmModal } from './components/game/exit-confirm-modal';
import { Card } from './components/ui/card';
import { useGame } from './hooks/useGame';
import { useBattleView } from './hooks/useBattleView';
import { useAppActions } from './hooks/useAppActions';
import { useSettings } from './hooks/useSettings';
import { useScreenHistory } from './hooks/useScreenHistory';
import { useNavigation } from './hooks/useNavigation';
import { useSwipeBack } from './hooks/useSwipeBack';
import { ScreenTransition } from './components/game/ScreenTransition';
import { playSound, preloadSound } from './lib/sound';
import { enemyLabel } from './lib/names';

export default function App() {
  const game = useGame();
  const { settings } = useSettings();
  const {
    state, question, isMulti, myId, me, opponent,
    enemyAvatar, backgroundIndex, playerHp, enemyHp,
    correct, playerState, enemyState, isAttacker
  } = useBattleView();
  const {
    screen, level, avatar, room, playerId, players,
    questions, index, options, selected, revealed, combatEffect
  } = state;
  const setScreen = state.setScreen;

  useScreenHistory(screen, setScreen, () => {
    if (screen !== 'game') return true;
    setExitConfirmOpen(true);
    return false;
  });

  const navIntent = useNavigation(screen);

  const [generalConfigOpen, setGeneralConfigOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false);
  const [pendingExit, setPendingExit] = useState(false);
  const [firstTurnAnimationRoom, setFirstTurnAnimationRoom] = useState<string | null>(null);
  const correctSoundRef = useRef(false);
  const victorySoundRef = useRef(false);

  const { handleSelectMode, handleSelectLevel, handleStart, handleAnswer, handleNext, handleRestart } =
    useAppActions({ game, state, level, avatar, isMulti });

  const enemyName = enemyLabel(enemyAvatar, isMulti ? opponent?.name : null);
  const outcome: 'victory' | 'defeat' =
    playerHp <= 0 ? 'defeat' : enemyHp <= 0 ? 'victory' : playerHp >= enemyHp ? 'victory' : 'defeat';
  const resultAvatar = me?.avatar ?? avatar;
  const showFirstTurnAnimation =
    screen === 'game' && isMulti && room !== null && room.current === 0 && firstTurnAnimationRoom !== room.code;
  const firstAttackerName = room?.players.find((player) => player.id === room.turn)?.name ?? '';
  const firstTurnRoomCode = room?.code;

  useEffect(() => {
    if (screen !== 'game' || !isMulti || room?.current !== 0) {
      setFirstTurnAnimationRoom(null);
    }
  }, [isMulti, room?.current, screen]);

  const finishFirstTurnAnimation = useCallback(() => {
    if (firstTurnRoomCode) setFirstTurnAnimationRoom(firstTurnRoomCode);
  }, [firstTurnRoomCode]);

  const requestExit = useCallback(() => {
    if (screen === 'game') {
      setExitConfirmOpen(true);
      return;
    }
    setScreen('menu');
  }, [screen, setScreen]);

  const goBack = useCallback(() => {
    if (screen === 'welcome') return;
    if (screen === 'game') {
      setExitConfirmOpen(true);
      return;
    }
    if (screen === 'menu') {
      setScreen('welcome');
      return;
    }
    setScreen('menu');
  }, [screen, setScreen]);

  useSwipeBack({
    enabled: settings.showNavigationButtons,
    onBack: goBack,
    currentScreen: screen,
  });

  const goExit = () => {
    requestExit();
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'F1') {
        event.preventDefault();
        setHelpOpen(true);
        return;
      }
      if (event.key !== 'Escape') return;
      if (document.querySelector('dialog[open]')) return;
      if (screen === 'game' || screen === 'welcome') return;
      event.preventDefault();
      goBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goBack, screen]);

  useEffect(() => {
    if (!pendingExit) return;
    const check = () => {
      if (window.history.state?.modal) return;
      window.history.replaceState({ ...window.history.state, screen: 'menu' }, '');
      setScreen('menu');
      setPendingExit(false);
    };
    window.addEventListener('popstate', check);
    return () => window.removeEventListener('popstate', check);
  }, [pendingExit, setScreen]);

  useEffect(() => {
    preloadSound('correct', settings.correctSound);
  }, [settings.correctSound]);

  useEffect(() => {
    if (!revealed) {
      correctSoundRef.current = false;
      return;
    }
    if (!isMulti && correct && !correctSoundRef.current) {
      correctSoundRef.current = true;
      void playSound('correct', settings.soundEnabled, settings.soundVolume, settings.correctSound);
    }
  }, [revealed, correct, isMulti, settings.soundEnabled, settings.soundVolume, settings.correctSound]);

  useEffect(() => {
    if (!isMulti || !combatEffect?.correct || combatEffect.defenderId !== playerId) return;
    void playSound('correct', settings.soundEnabled, settings.soundVolume, settings.correctSound);
  }, [combatEffect?.nonce, combatEffect?.correct, combatEffect?.defenderId, isMulti, playerId, settings.soundEnabled, settings.soundVolume, settings.correctSound]);

  useEffect(() => {
    if (screen !== 'results') {
      victorySoundRef.current = false;
      return;
    }
    if (outcome === 'victory' && !victorySoundRef.current) {
      victorySoundRef.current = true;
      void playSound('victory', settings.soundEnabled, settings.soundVolume);
    }
  }, [screen, outcome, settings.soundEnabled, settings.soundVolume]);

  const isGeneralScreen = screen !== 'game';

  return (
    <div
      className={
        'app-shell flex min-h-screen flex-col bg-bg text-fg' + (isGeneralScreen ? ' general-ui' : '')
      }
      style={{
        fontFamily:
          settings.font === 'mono'
            ? 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
            : 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        ...(isGeneralScreen
          ? { '--general-text-size': `${settings.generalTextSize}px` }
          : {})
      } as import('react').CSSProperties}
    >
      {screen !== 'game' && screen !== 'welcome' && <Header />}
      <main
        className={
          screen === 'game'
            ? 'app-main app-main--game'
            : screen === 'welcome'
              ? 'app-main app-main--welcome'
              : 'app-main'
        }
      >
        {game.error && (
          <Card className="border-red-500 text-red-500" role="alert">
            {game.error}
          </Card>
        )}

        <ScreenTransition intent={navIntent}>
          {screen === 'welcome' && <WelcomeScreen onEnter={() => state.setScreen('menu')} />}

          {screen === 'menu' && (
            <MenuScreen
              onSelect={handleSelectMode}
              onLibrary={() => state.setScreen('library')}
            />
          )}

          {screen === 'library' && <LibraryScreen />}

          {screen === 'test-select' && <TestSelectScreen />}

          {screen === 'level' && <LevelScreen onSelect={handleSelectLevel} />}

          {screen === 'character' && (
            <CharacterScreen
              avatar={avatar}
              onChange={state.setAvatar}
              onStart={() => handleStart(avatar)}
            />
          )}

          {screen === 'lobby' && (
            <LobbyScreen
              room={room}
              playerId={playerId}
              avatar={avatar}
              onAvatar={state.setAvatar}
              onCreate={game.createRoom}
              onJoin={game.joinRoom}
              onStart={game.startMulti}
              onSelectTest={game.selectTest}
              onLeave={() => {
                game.leaveRoom();
                state.setRoom(null);
                state.setScreen('menu');
              }}
            />
          )}

          {screen === 'game' && (question || isMulti) && (
            <GameScreen
              question={question}
              options={options}
              selected={selected}
              revealed={revealed}
              correct={correct}
              index={index}
              total={questions.length}
              settings={settings}
              playerAvatar={me?.avatar ?? avatar}
              enemyAvatar={enemyAvatar}
              playerState={playerState}
              enemyState={enemyState}
              backgroundIndex={backgroundIndex}
              playerHp={playerHp}
              enemyHp={enemyHp}
              playerName={me?.name ?? 'Tú'}
               enemyName={enemyName}
               onAnswer={handleAnswer}
               onNext={handleNext}
               onExit={requestExit}
               isAttacker={isAttacker}
               attackQuestions={isAttacker ? questions : undefined}
               onSelectAttack={isAttacker ? game.selectQuestionMulti : undefined}
               inputLocked={showFirstTurnAnimation}
               multiPhase={isMulti ? room?.phase : undefined}
            />
          )}

          {screen === 'results' && (
            <ResultsScreen
              players={players}
              playerId={myId}
              avatar={resultAvatar}
              outcome={outcome}
              onRestart={handleRestart}
              onMenu={() => state.setScreen('menu')}
            />
          )}
        </ScreenTransition>

        {showFirstTurnAnimation && room && (
          <FirstAttackAnimation
            key={room.code}
            playerNames={[room.players[0]?.name ?? 'Jugador 1', room.players[1]?.name ?? 'Jugador 2']}
            firstAttackerName={firstAttackerName}
            onComplete={finishFirstTurnAnimation}
          />
        )}

        {settings.showNavigationButtons && screen !== 'welcome' && (
          <NavigationBar
            onBack={goBack}
            onNext={handleNext}
            onExit={goExit}
            showNext={screen === 'game' && revealed && !isMulti}
            showExit={screen === 'game'}
          />
        )}
        {screen !== 'welcome' && <HelpFab onClick={() => setHelpOpen(true)} />}
        <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
        <ExitConfirmModal
          open={exitConfirmOpen}
          onClose={() => setExitConfirmOpen(false)}
          onConfirm={() => {
            setExitConfirmOpen(false);
            setPendingExit(true);
          }}
        />
      </main>
      {screen === 'menu' && (
        <>
          <GeneralConfigFab onClick={() => setGeneralConfigOpen(true)} />
          <GeneralConfigModal open={generalConfigOpen} onClose={() => setGeneralConfigOpen(false)} />
        </>
      )}
      {screen !== 'game' && screen !== 'welcome' && <Footer />}
    </div>
  );
}
