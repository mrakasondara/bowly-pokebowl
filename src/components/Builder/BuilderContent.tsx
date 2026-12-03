"use client";

import { useState } from "react";
import { BuilderHeader } from "./BuilderHeader";
import { StepNavigationBar } from "./StepNavigationBar";
import { IngredientStep } from "./IngredientStep/IngredientStep";
import { BowlPreviewSummary } from "./BowlPreviewSummary";
import { useSearchParams } from "react-router-dom";
import { useBuilderStore } from "@/lib/store/useBuilderStore";

export const BuilderContent = () => {
  const [searchParams] = useSearchParams();
  const {
    bowlConfigStore,
    setBowlConfigStore,
    bowlNameStore,
    setBowlNameStore,
  } = useBuilderStore();

  const isCustomizeBuilder = Boolean(
    searchParams.get("builder") === "customize"
  );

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

  const builderHeaderProps = {
    setBowlConfig: isCustomizeBuilder ? setBowlConfigStore : setBowlConfig,
    setBowlName: isCustomizeBuilder ? setBowlNameStore : setBowlName,
    setBuilderStep,
  };
  const stepNavigationProps = { builderStep, setBuilderStep };
  const ingredientStepProps = {
    bowlConfig: isCustomizeBuilder ? bowlConfigStore : bowlConfig,
    setBowlConfig: isCustomizeBuilder ? setBowlConfigStore : setBowlConfig,
    setBuilderStep,
    builderStep,
    bowlName: isCustomizeBuilder ? bowlNameStore : bowlName,
    setBowlName: isCustomizeBuilder ? setBowlNameStore : setBowlName,
  };
  const bowlPreviewSummaryProps = {
    bowlName: isCustomizeBuilder ? bowlNameStore : bowlName,
    bowlConfig: isCustomizeBuilder ? bowlConfigStore : bowlConfig,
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
