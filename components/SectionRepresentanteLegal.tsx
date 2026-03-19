// components/SectionRepresentanteLegal.tsx
"use client";

import React from "react";
import { FormErrors } from "../app/page";

export type DadosRepresentante = {
    nomeRepresentante: string;
    cpfRepresentante: string;
};

type Props = {
    value: DadosRepresentante;
    onChange: (value: DadosRepresentante) => void;
    errors: FormErrors;
};

export default function SectionRepresentanteLegal({ value, onChange, errors }: Props) {
    
    function formatCpf(v: string) {
        return v
            .replace(/\D/g, "")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d{1,2})/, "$1-$2")
            .replace(/(-\d{2})\d+?$/, "$1");
    }

    function handleChange(field: keyof DadosRepresentante, fieldValue: string) {
        let finalValue = fieldValue;
        if (field === "cpfRepresentante") finalValue = formatCpf(fieldValue);
        
        onChange({ ...value, [field]: finalValue });
    }

    const inputClasses = (hasError: boolean | undefined) => 
        `w-full p-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-pv-blue-900 transition bg-white
        ${hasError ? "border-red-500" : "border-gray-300"}`;

    return (
        <div className="mb-8 border border-gray-200 rounded-lg overflow-hidden shadow-lg">
            <div className="bg-gray-100 px-4 py-3 rounded-t-md border-b border-gray-200">
                <h5 className="text-sm md:text-base font-bold text-gray-800 uppercase">
                    DADOS DO REPRESENTANTE LEGAL
                </h5>
            </div>

            <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    
                    {/* Nome do Representante */}
                    <div className="md:col-span-8">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            NOME DO REPRESENTANTE: <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="nomeRepresentante"
                            value={value.nomeRepresentante}
                            onChange={(e) => handleChange("nomeRepresentante", e.target.value.toUpperCase())}
                            placeholder="Nome completo de quem assina"
                            className={inputClasses(!!errors.nomeRepresentante)}
                        />
                        {errors.nomeRepresentante && <p className="text-red-600 text-xs mt-1">{errors.nomeRepresentante}</p>}
                    </div>

                    {/* CPF do Representante */}
                    <div className="md:col-span-4">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            CPF DO REPRESENTANTE: <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="cpfRepresentante"
                            value={value.cpfRepresentante}
                            onChange={(e) => handleChange("cpfRepresentante", e.target.value)}
                            placeholder="000.000.000-00"
                            className={inputClasses(!!errors.cpfRepresentante)}
                        />
                        {errors.cpfRepresentante && <p className="text-red-600 text-xs mt-1">{errors.cpfRepresentante}</p>}
                    </div>

                </div>
            </div>
        </div>
    );
}