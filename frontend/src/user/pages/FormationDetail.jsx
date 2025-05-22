import { useParams, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { MoveLeft } from "lucide-react";
import Carousel from "../components/Carousel";
import { getFormationDetail } from "../services/formationService";

export const FormationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formation, setFormation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFormations = async () => {
      setLoading(true);
      try {
        const data = await getFormationDetail(id);
        setFormation(data);
      } catch (error) {
        console.log(error);
        // Gérer l'erreur si besoin
        setFormation(null);
      } finally {
        setLoading(false);
      }
    };
    fetchFormations();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 flex items-center text-blue-600 hover:underline"
      >
        <MoveLeft className="w-5 h-5 mr-1" />
        Retour
      </button>
      <h1 className="text-4xl font-bold">{formation.titre}</h1>

      <p className="text-gray-600 dark:text-gray-300">
        {formation.domaine} · {formation.niveau} · {formation.type}
      </p>

      {/* Carrousel d'images */}
      <Carousel images={formation.images} />

      {/* Description complète en Markdown */}
      <div className="prose dark:prose-invert max-w-none">
        <ReactMarkdown>{formation.details}</ReactMarkdown>
      </div>

      {/* Informations pratiques */}
      <div className="grid grid-cols-1 text-[var(--text-dark)] dark:text-[var(--text-light)] sm:grid-cols-2 gap-4 bg-[var(--bg-dark)] dark:bg-[var(--bg-light)] p-4 rounded">
        <p>
          <strong>Date :</strong> {formation.dateDebut}
        </p>
        <p>
          <strong>Durée :</strong> {formation.duree}
        </p>
        <p>
          <strong>Formateur :</strong> {formation.instructor}
        </p>
        <p>
          <strong>Prix :</strong> {formation.droitInscription} MGA{" "}
        </p>
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-4 py-2 rounded hover:bg-gray-300 dark:hover:bg-gray-600"
        >
          <MoveLeft className=" mr-1" />
          Retour
        </button>
        {/* {formation.isUpcoming && (
          <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
            S'inscrire
          </button>
        )} */}
        <button className="bg-[var(--bg-dark)] dark:bg-[var(--bg-light)] text-[var(--text-dark)] dark:text-[var(--text-light)] py-2 px-6 rounded transition">
          S'inscrire
        </button>
      </div>
    </div>
  );
};
