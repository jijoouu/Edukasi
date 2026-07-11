import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import Scene1 from "./components/scenes/Scene1";
import Scene2 from "./components/scenes/Scene2";
import Scene3 from "./components/scenes/Scene3";
import Scene4 from "./components/scenes/Scene4";
import FeedbackPopup from "./components/popups/FeedbackPopup";
import EdukasiPage from "./components/pages/EdukasiPage";
import Modal from "./components/ui/Modal";
import Navbar from "./components/ui/Navbar";
import { scenarios } from "./data/contents";

export default function App() {
  const [scene, setScene] = useState("minigame"); // 'minigame', 'popup', 'edukasi'
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [actionTaken, setActionTaken] = useState(null); // 'lapor' | 'tangani'

  const currentScenario = scenarios[currentScenarioIndex];

  const handleLapor = useCallback(() => {
    setActionTaken("lapor");
    setScene("popup");
  }, []);

  const handleTangani = useCallback(() => {
    setActionTaken("tangani");
    setScene("popup");
  }, []);

  const handleBackToGame = useCallback(() => {
    setScene("minigame");
  }, []);

  const handleNextScenario = useCallback(() => {
    setCurrentScenarioIndex((prev) => (prev + 1) % scenarios.length);
    setScene("minigame");
  }, []);

  const handleGoEdukasi = useCallback(() => {
    setScene("edukasi");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleBackToHome = useCallback(() => {
    setScene("minigame");
  }, []);

  const renderCurrentScene = () => {
    if (currentScenario.component === "Scene1") {
      return (
        <Scene1
          key={`scene-${currentScenario.id}`}
          scenario={currentScenario}
          onLapor={handleLapor}
          onTangani={handleTangani}
        />
      );
    }
    if (currentScenario.component === "Scene2") {
      return (
        <Scene2
          key={`scene-${currentScenario.id}`}
          scenario={currentScenario}
          onLapor={handleLapor}
          onTangani={handleTangani}
        />
      );
    }
    if (currentScenario.component === "Scene3") {
      return (
        <Scene3
          key={`scene-${currentScenario.id}`}
          scenario={currentScenario}
          onLapor={handleLapor}
          onTangani={handleTangani}
        />
      );
    }
    if (currentScenario.component === "Scene4") {
      return (
        <Scene4
          key={`scene-${currentScenario.id}`}
          scenario={currentScenario}
          onLapor={handleLapor}
          onTangani={handleTangani}
        />
      );
    }
    return null;
  };

  const getPopupData = () => {
    if (!actionTaken) return null;
    return actionTaken === "lapor" 
      ? currentScenario.popupLapor 
      : currentScenario.popupTangani;
  };

  const popupData = getPopupData();

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
      {scene === "minigame" && renderCurrentScene()}

      {scene === "edukasi" && (
        <EdukasiPage key="edukasi" onBackToHome={handleBackToHome} />
      )}

      <Modal
        key="feedbackModal"
        isOpen={scene === "popup"}
        onClose={handleBackToGame}
        tintColor={popupData?.isSuccess ? "#22c55e" : "#dc2626"}
      >
        {popupData && (
          <FeedbackPopup
            popupData={popupData}
            onLearn={handleGoEdukasi}
            onAction={popupData.isSuccess ? handleNextScenario : handleBackToGame}
          />
        )}
      </Modal>
    </AnimatePresence>
    </>
  );
}
