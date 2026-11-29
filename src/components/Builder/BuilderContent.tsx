"use client";

import { useState } from "react";
import { BuilderHeader } from "./BuilderHeader";
import { StepNavigationBar } from "./StepNavigationBar";
import { IngredientStep } from "./IngredientStep/IngredientStep";
import { BowlPreviewSummary } from "./BowlPreviewSummary";

export const BuilderContent = () => {
  const [builderStep, setBuilderStep] = useState(1);
  const [bowlName, setBowlName] = useState("My Custom Poke Bowl");
  const [bowlConfig, setBowlConfig] = useState({
    base: "sushi-rice",
    protein: "salmon",
    toppings: ["avocado", "edamame", "cucumber"],
    sauces: ["spicy-mayo"],
    extras: [],
  });
  const [builderQty, setBuilderQty] = useState(1);

  const builderHeaderProps = { setBowlConfig, setBowlName, setBuilderStep };
  const stepNavigationProps = { builderStep, setBuilderStep };
  const ingredientStepProps = {
    bowlConfig,
    setBowlConfig,
    setBuilderStep,
    builderStep,
    bowlName,
    setBowlName,
  };
  const bowlPreviewSummaryProps = {
    bowlName,
    bowlConfig,
    builderQty,
    setBuilderQty,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <BuilderHeader {...builderHeaderProps} />
      <StepNavigationBar {...stepNavigationProps} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <IngredientStep {...ingredientStepProps} />
        <BowlPreviewSummary {...bowlPreviewSummaryProps} />
      </div>
    </div>
  );
};
