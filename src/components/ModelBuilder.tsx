"use client";

import { ModelWeights } from "@/lib/firebase";
import { BarChart3, TrendingUp, Trophy, Activity, CloudRain, Target } from "lucide-react";
import React from "react";

interface ModelBuilderProps {
  weights: ModelWeights;
  onWeightsChange: (newWeights: ModelWeights) => void;
}

const pillars = [
  { id: 'speed', label: 'Speed', Icon: BarChart3, color: 'text-blue-600', bg: 'bg-blue-100' },
  { id: 'pace', label: 'Pace', Icon: CloudRain, color: 'text-green-600', bg: 'bg-green-100' },
  { id: 'class', label: 'Class', Icon: Target, color: 'text-red-600', bg: 'bg-red-100' },
  { id: 'form', label: 'Form', Icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { id: 'trainer', label: 'Trainer', Icon: Trophy, color: 'text-amber-600', bg: 'bg-amber-100' },
  { id: 'trip', label: 'Trip', Icon: Activity, color: 'text-purple-600', bg: 'bg-purple-100' },
] as const;

export function ModelBuilder({ weights, onWeightsChange }: ModelBuilderProps) {
  
  const totalWeight = Object.values(weights).reduce((sum, val) => sum + val, 0);

  const handleSliderChange = (pillar: keyof ModelWeights, value: number) => {
    const currentValue = weights[pillar];
    const diff = value - currentValue;
    
    if (diff === 0) return;

    // --- THIS LINE IS THE FIX ---
    const remainingDiff = -diff; // Changed 'let' to 'const'
    
    const newWeights = { ...weights, [pillar]: value };
    const otherPillars = pillars.filter(p => p.id !== pillar);
    const totalOtherWeight = totalWeight - currentValue;

    if (totalOtherWeight > 0) {
      otherPillars.forEach(p => {
        const proportion = weights[p.id] / totalOtherWeight;
        const change = remainingDiff * proportion;
        newWeights[p.id] += change;
      });
    } else {
      const changePerPillar = remainingDiff / otherPillars.length;
      otherPillars.forEach(p => {
        newWeights[p.id] += changePerPillar;
      });
    }

    let currentTotal = 0;
    Object.keys(newWeights).forEach(key => {
      const k = key as keyof ModelWeights;
      newWeights[k] = Math.round(newWeights[k]);
      currentTotal += newWeights[k];
    });
    
    const roundingError = 100 - currentTotal;
    if (roundingError !== 0) {
      const pillarToAdjust = otherPillars
        .sort((a, b) => newWeights[b.id] - newWeights[a.id])[0];
        
      if (pillarToAdjust && newWeights[pillarToAdjust.id] + roundingError >= 0) {
        newWeights[pillarToAdjust.id] += roundingError;
      } else {
         newWeights[pillar] += roundingError;
      }
    }
    
    onWeightsChange(newWeights);
  };

  return (
    <section className="mb-12">
      <h2 className="font-serif font-bold text-3xl text-center mb-8 text-slate-900 relative">
        Build Your Analytical Model
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-12 h-0.5 bg-gradient-to-r from-amber-400 to-blue-600 rounded-full"></div>
      </h2>
      <div className="grid md:grid-cols-2 gap-x-8 gap-y-6 bg-slate-50 p-6 rounded-xl border border-slate-200">
        {pillars.map(({ id, label, Icon, color, bg }) => (
          <div key={id} className="flex items-center">
            <div className={`w-10 h-10 ${bg} rounded-lg flex items-center justify-center mr-4 shrink-0`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div className="w-full">
              <div className="flex justify-between items-center mb-1">
                <label htmlFor={id} className="font-semibold text-slate-700">{label}</label>
                <span className={`font-bold text-sm ${color} bg-white px-2 py-0.5 rounded-md border border-slate-200`}>{weights[id]}%</span>
              </div>
              <input
                id={id}
                type="range"
                min="0"
                max="100"
                step="1"
                value={weights[id]}
                onChange={(e) => handleSliderChange(id, parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
          </div>
        ))}
      </div>
       <p className={`text-center mt-4 font-semibold ${totalWeight !== 100 ? 'text-red-500' : 'text-slate-600'}`}>
          Total Weight: {totalWeight}%
        </p>
    </section>
  );
}