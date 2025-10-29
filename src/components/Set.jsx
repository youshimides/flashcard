import { useState } from "react";
import { Card } from "./Card";
import data from "../data.json";
import "./Set.css";

export function Set() {
  const [step, setStep] = useState(0);

  return (
    <div>
      <h2>Название набора</h2>
      <Card
        key={data[step].id}
        front={data[step].front}
        back={data[step].back}
      />
      <div className="controls">
        <button
          disabled={step === 0}
          onClick={() => setStep(step - 1)}
        >
          Назад
        </button>
        <span>{step + 1} / {data.length}</span>
        <button
          disabled={step === data.length - 1}
          onClick={() => setStep(step + 1)}
        >
          Вперёд
        </button>
      </div>
    </div>
  );
}