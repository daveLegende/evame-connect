// src/core/hooks/useVenteForm.ts
import { useState } from "react";
export const useVenteForm = () => {
    const [formData, setFormData] = useState({
        clientId: "",
        clientNom: "",
        clientTel: "",
        motoId: "",
        motoModele: "",
        motoMarque: "",
        montant: "",
        modeAchat: "",
        modePaiement: "",
        remise: "",
        observations: "",
    });
    const [errors, setErrors] = useState({});
    const [submitError, setSubmitError] = useState(null); // ← Correction 1 : ajout de setSubmitError
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
        setSubmitError(null);
    };
    const setField = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };
    const validate = () => {
        const newErrors = {};
        if (!formData.clientId)
            newErrors.clientId = "Veuillez sélectionner un client";
        if (!formData.motoId)
            newErrors.motoId = "Veuillez sélectionner une moto";
        if (!formData.montant || Number(formData.montant) <= 0)
            newErrors.montant = "Le montant doit être supérieur à 0";
        if (!formData.modeAchat)
            newErrors.modeAchat = "Veuillez sélectionner le mode d'achat";
        if (!formData.modePaiement)
            newErrors.modePaiement = "Veuillez sélectionner le mode de paiement";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    return {
        formData,
        setFormData,
        setField,
        errors,
        setErrors,
        submitError,
        setSubmitError, // ← Correction 2 : exporter setSubmitError
        handleChange,
        validate
    };
};
