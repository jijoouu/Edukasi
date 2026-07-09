import { motion } from "framer-motion";
import { Siren, HandPalm } from "@phosphor-icons/react";
import DialogBox from "../ui/DialogBox";
import Button from "../ui/Button";
import SceneBackground from "../ui/SceneBackground";

export default function Scene4({ scenario, onLapor, onTangani }) {
  return (
    <SceneBackground
      sceneId="car-accident"
      alt="Kecelakaan mobil di jalan dengan asap dan latar langit senja - situasi darurat lalu lintas"
    >
      <div className="mt-auto mb-6 md:mb-8 px-4 space-y-5">
        <DialogBox text={scenario.dialog} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 justify-center max-w-xl mx-auto"
        >
          <Button variant="emergency" size="lg" onClick={onLapor} fullWidth className="animate-pulse-ring">
            <span className="inline-flex items-center gap-2">
              <Siren size={18} weight="fill" />
              {scenario.buttonLapor}
            </span>
          </Button>
          <Button variant="outline" size="lg" onClick={onTangani} fullWidth className="border-warning/60 text-warning hover:bg-warning-soft hover:border-warning">
            <span className="inline-flex items-center gap-2">
              <HandPalm size={18} weight="bold" />
              {scenario.buttonTangani}
            </span>
          </Button>
        </motion.div>
      </div>
    </SceneBackground>
  );
}
