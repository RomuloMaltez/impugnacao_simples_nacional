"use client";

import React from "react";
import { FormErrors } from "../app/page";

export type DadosFatosDireito = {
    fatos: string;
    preliminar: string;
    merito: string;
};

type Props = {
    value: DadosFatosDireito;
    onChange: (value: DadosFatosDireito) => void;
    errors: FormErrors;
};

export default function SectionFatosDireito({ value, onChange, errors }: Props) {
    function handleChange(field: keyof DadosFatosDireito, fieldValue: string) {
        onChange({ ...value, [field]: fieldValue });
    }

    const textareaClasses = (hasError: boolean | undefined) => 
        `w-full p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-pv-blue-900 transition bg-white resize-y min-h-[120px]
        ${hasError ? "border-red-500" : "border-gray-300"}`;

    return (
        <>
            {/* I - DOS FATOS */}
            <div className="mb-8 border border-gray-200 rounded-lg overflow-hidden shadow-lg">
                <div className="bg-gray-100 px-4 py-3 rounded-t-md border-b border-gray-200">
                    <h5 className="text-sm md:text-base font-bold text-gray-800 uppercase">
                        I - DOS FATOS
                    </h5>
                </div>

                <div className="p-6">
                    <p className="text-xs text-gray-500 mb-3">
                        Descrição dos motivos de fato, de forma minuciosa e clara. Deverão ser descritos aqueles refutados importantes para a solução do conflito.
                    </p>
                    <textarea
                        name="fatos"
                        value={value.fatos}
                        onChange={(e) => handleChange("fatos", e.target.value)}
                        placeholder="Descreva os fatos detalhadamente..."
                        className={textareaClasses(!!errors.fatos)}
                    />
                    {errors.fatos && <p className="text-red-600 text-xs mt-1">{errors.fatos}</p>}
                </div>
            </div>

            {/* II - DO DIREITO */}
            <div className="mb-8 border border-gray-200 rounded-lg overflow-hidden shadow-lg">
                <div className="bg-gray-100 px-4 py-3 rounded-t-md border-b border-gray-200">
                    <h5 className="text-sm md:text-base font-bold text-gray-800 uppercase">
                        II - DO DIREITO
                    </h5>
                </div>

                <div className="p-6 space-y-6">
                    {/* II. 1 - PRELIMINAR */}
                    <div>
                        <label className="block font-bold mb-1 text-sm text-pv-blue-900 uppercase">
                            II. 1 - PRELIMINAR: <span className="text-gray-400 font-normal text-xs">(Opcional)</span>
                        </label>
                        <p className="text-xs text-gray-500 mb-2">
                            Nas preliminares pode-se alegar tudo o que precisa ser decidido antes de apreciar o mérito. A preliminar não discute as razões de impugnação e sim as razões que podem modificar, inclusive anular o Termo de Indeferimento.
                        </p>
                        <textarea
                            name="preliminar"
                            value={value.preliminar}
                            onChange={(e) => handleChange("preliminar", e.target.value)}
                            placeholder="Descreva as preliminares (se houver)..."
                            className={textareaClasses(!!errors.preliminar)}
                        />
                        {errors.preliminar && <p className="text-red-600 text-xs mt-1">{errors.preliminar}</p>}
                    </div>

                    {/* II. 2 - MÉRITO */}
                    <div>
                        <label className="block font-bold mb-1 text-sm text-pv-blue-900 uppercase">
                            II. 2 - MÉRITO: <span className="text-red-500">*</span>
                        </label>
                        <p className="text-xs text-gray-500 mb-2">
                            Descrição do direito em que se fundamenta, os pontos de discordância, as razões e provas documentais que possuir (anexá-las).
                        </p>
                        <textarea
                            name="merito"
                            value={value.merito}
                            onChange={(e) => handleChange("merito", e.target.value)}
                            placeholder="Descreva o mérito e o direito em que se fundamenta..."
                            className={textareaClasses(!!errors.merito)}
                        />
                        {errors.merito && <p className="text-red-600 text-xs mt-1">{errors.merito}</p>}
                    </div>
                </div>
            </div>
        </>
    );
}