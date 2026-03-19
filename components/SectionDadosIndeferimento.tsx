// components/SectionDadosIndeferimento.tsx
"use client";

import React from "react";
import { FormErrors } from "../app/page"; // Ajuste o caminho se necessário

export type DadosIndeferimento = {
    numeroTermo: string;
    dataTermo: string;
};

type Props = {
    value: DadosIndeferimento;
    onChange: (value: DadosIndeferimento) => void;
    errors: FormErrors;
};

export default function SectionDadosIndeferimento({ value, onChange, errors }: Props) {
    function handleChange(field: keyof DadosIndeferimento, fieldValue: string) {
        onChange({ ...value, [field]: fieldValue });
    }

    const inputClasses = (hasError: boolean | undefined) => 
        `w-full p-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-pv-blue-900 transition bg-white
        ${hasError ? "border-red-500" : "border-gray-300"}`;

    return (
        <div className="mb-8 border border-gray-200 rounded-lg overflow-hidden shadow-lg">
            <div className="bg-gray-100 px-4 py-3 rounded-t-md border-b border-gray-200">
                <h5 className="text-sm md:text-base font-bold text-gray-800 uppercase">
                    DADOS DO DOCUMENTO DE INDEFERIMENTO
                </h5>
            </div>

            <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    
                    {/* Número do Termo */}
                    <div className="md:col-span-8">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            Nº DO TERMO DE INDEFERIMENTO: <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="numeroTermo"
                            value={value.numeroTermo}
                            onChange={(e) => handleChange("numeroTermo", e.target.value)}
                            placeholder="Ex: 12345/2024"
                            className={inputClasses(!!errors.numeroTermo)}
                        />
                        {errors.numeroTermo && <p className="text-red-600 text-xs mt-1">{errors.numeroTermo}</p>}
                    </div>

                    {/* Data do Termo */}
                    <div className="md:col-span-4">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            DATA DO TERMO: <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="date"
                            name="dataTermo"
                            value={value.dataTermo}
                            onChange={(e) => handleChange("dataTermo", e.target.value)}
                            className={inputClasses(!!errors.dataTermo)}
                        />
                        {errors.dataTermo && <p className="text-red-600 text-xs mt-1">{errors.dataTermo}</p>}
                    </div>

                </div>
            </div>
        </div>
    );
}