"use client";

import { useEffect, useState } from "react";

export function useStepPlayback({ onCommitStep } = {}) {
  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [autoRunMode, setAutoRunMode] = useState(true);

  const hasActiveRun = steps.length > 0;
  const currentStep = hasActiveRun ? steps[stepIndex] : null;

  useEffect(() => {
    if (!isAutoPlaying || !hasActiveRun) return undefined;

    if (stepIndex >= steps.length - 1) {
      setIsAutoPlaying(false);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setStepIndex((prev) => {
        const next = Math.min(prev + 1, steps.length - 1);
        if (onCommitStep && steps[next]) {
          onCommitStep(steps[next]);
        }
        return next;
      });
    }, 850);

    return () => window.clearTimeout(timer);
  }, [isAutoPlaying, hasActiveRun, stepIndex, steps, onCommitStep]);

  const startRun = (generatedSteps, forceAutoPlay) => {
    const shouldAuto =
      typeof forceAutoPlay === "boolean" ? forceAutoPlay : autoRunMode;
    setSteps(generatedSteps);
    setStepIndex(0);
    setIsAutoPlaying(shouldAuto && generatedSteps.length > 1);
    if (onCommitStep && generatedSteps[0]) {
      onCommitStep(generatedSteps[0]);
    }
  };

  const goToStep = (index) => {
    if (!hasActiveRun) return;
    const bounded = Math.max(0, Math.min(index, steps.length - 1));
    setStepIndex(bounded);
    if (onCommitStep && steps[bounded]) {
      onCommitStep(steps[bounded]);
    }
  };

  const nextStep = () => {
    setIsAutoPlaying(false);
    if (stepIndex < steps.length - 1) {
      goToStep(stepIndex + 1);
    }
  };

  const prevStep = () => {
    setIsAutoPlaying(false);
    if (stepIndex > 0) {
      goToStep(stepIndex - 1);
    }
  };

  const toggleAutoPlay = () => {
    if (!hasActiveRun) return;
    if (stepIndex >= steps.length - 1) {
      goToStep(0);
      setIsAutoPlaying(steps.length > 1);
      return;
    }
    setIsAutoPlaying((prev) => !prev);
  };

  const toggleAutoRunMode = () => {
    setAutoRunMode((prev) => {
      const next = !prev;
      if (!next) {
        setIsAutoPlaying(false);
      }
      return next;
    });
  };

  const clearRun = () => {
    setIsAutoPlaying(false);
    setSteps([]);
    setStepIndex(0);
  };

  return {
    steps,
    stepIndex,
    isAutoPlaying,
    autoRunMode,
    hasActiveRun,
    currentStep,
    startRun,
    goToStep,
    nextStep,
    prevStep,
    toggleAutoPlay,
    toggleAutoRunMode,
    clearRun,
    setIsAutoPlaying,
  };
}
