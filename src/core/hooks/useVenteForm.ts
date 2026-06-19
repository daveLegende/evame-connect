// src/core/hooks/useVenteForm.ts
import { useState } from "react";
import { ModeAchat, ModePaiement } from "@/domain/models/Vente";

interface VenteFormData {
  clientId: string;
  clientNom: string;
  clientTel: string;
  motoId: string;
  motoModele: string;
  motoMarque: string;
  montant: string;
  modeAchat: ModeAchat | "";
  modePaiement: ModePaiement | "";
  remise: string;
  observations: string;
}

export const useVenteForm = () => {
  const [formData, setFormData] = useState<VenteFormData>({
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

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null); // ← Correction 1 : ajout de setSubmitError

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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

  const setField = (field: keyof VenteFormData, value: any) => {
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
    const newErrors: Record<string, string> = {};
    if (!formData.clientId) newErrors.clientId = "Veuillez sélectionner un client";
    if (!formData.motoId) newErrors.motoId = "Veuillez sélectionner une moto";
    if (!formData.montant || Number(formData.montant) <= 0) newErrors.montant = "Le montant doit être supérieur à 0";
    if (!formData.modeAchat) newErrors.modeAchat = "Veuillez sélectionner le mode d'achat";
    if (!formData.modePaiement) newErrors.modePaiement = "Veuillez sélectionner le mode de paiement";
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