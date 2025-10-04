import React from "react";

type Props = { name: string; level: number };

const SkillCard: React.FC<Props> = ({ name, level }) => {
  return (
    <div className="p-4 border rounded-md">
      <div className="flex justify-between mb-2">
        <span className="font-medium">{name}</span>
        <span className="text-sm">{Math.round(level)}%</span>
      </div>
      <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
        <div
          style={{ width: `${level}%` }}
          className="h-2 bg-gradient-to-r from-green-400 to-blue-500"
        ></div>
      </div>
    </div>
  );
};

export default SkillCard;
