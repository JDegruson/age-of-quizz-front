import React, { useEffect, useId, useRef, useState } from "react";
import styles from "./MediaUploadField.module.css";

interface MediaUploadFieldProps {
  kind: "image" | "audio";
  label: string;
  file: File | null;
  onChange: (file: File | null) => void;
}

const ACCEPT = { image: "image/*", audio: "audio/*" } as const;
const KIND_LABEL = { image: "une image", audio: "un fichier audio" } as const;

/**
 * Zone de dépôt : glisser-déposer un fichier, cliquer pour parcourir, ou
 * coller une image (Ctrl+V). Aperçu du fichier choisi.
 */
const MediaUploadField: React.FC<MediaUploadFieldProps> = ({
  kind,
  label,
  file,
  onChange,
}) => {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // Un fichier lâché à côté de la zone ouvrirait le fichier dans l'onglet et
  // ferait perdre la question en cours de saisie.
  useEffect(() => {
    const block = (e: DragEvent) => {
      if (e.dataTransfer?.types.includes("Files")) e.preventDefault();
    };
    window.addEventListener("dragover", block);
    window.addEventListener("drop", block);
    return () => {
      window.removeEventListener("dragover", block);
      window.removeEventListener("drop", block);
    };
  }, []);

  // Coller une image (Ctrl+V) n'importe où sur la page, sauf dans un champ
  // de saisie où le collage garde son sens habituel.
  const pickRef = useRef<(f: File) => void>(() => {});
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, [contenteditable='true']")) return;
      const pasted = Array.from(e.clipboardData?.files ?? []).find((f) =>
        f.type.startsWith(`${kind}/`),
      );
      if (pasted) {
        e.preventDefault();
        pickRef.current(pasted);
      }
    };
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [kind]);

  const pick = (candidate: File | null | undefined) => {
    if (!candidate) return;
    if (!candidate.type.startsWith(`${kind}/`)) {
      setError(`Ce fichier n'est pas ${KIND_LABEL[kind]}.`);
      return;
    }
    setError(null);
    onChange(candidate);
  };
  pickRef.current = pick;

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) {
      pick(dropped);
    } else {
      // Image glissée depuis une autre page web : on ne reçoit qu'une URL,
      // que le site d'origine ne laisse en général pas télécharger.
      setError(
        "Impossible de récupérer cette image : enregistre-la d'abord sur ton ordinateur, ou copie-la puis colle-la ici (Ctrl+V).",
      );
    }
  };


  const clear = () => {
    onChange(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="mb-4">
      <label className="form-label" htmlFor={inputId}>
        {label}
      </label>
      <div
        role="button"
        tabIndex={0}
        aria-describedby={`${inputId}-hint`}
        className={`${styles.dropzone} ${dragging ? styles.dragging : ""} ${
          file ? styles.filled : ""
        }`}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = "copy";
        }}
        onDragLeave={(e) => {
          // Ignore le passage du curseur sur un élément enfant de la zone.
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setDragging(false);
          }
        }}
        onDrop={handleDrop}
      >
        {file && previewUrl ? (
          <>
            {kind === "image" ? (
              <img src={previewUrl} alt="Aperçu" className={styles.preview} />
            ) : (
              <audio
                src={previewUrl}
                controls
                className={styles.audio}
                onClick={(e) => e.stopPropagation()}
              />
            )}
            <span className={styles.fileName}>{file.name}</span>
            <span className={styles.hint} id={`${inputId}-hint`}>
              Glisse un autre fichier ou clique pour le remplacer
            </span>
          </>
        ) : (
          <>
            <i
              className={`bi ${kind === "image" ? "bi-image" : "bi-music-note-beamed"} ${styles.icon}`}
              aria-hidden="true"
            ></i>
            <span className={styles.main}>
              {dragging
                ? "Lâche le fichier ici"
                : `Glisse ${KIND_LABEL[kind]} ici`}
            </span>
            <span className={styles.hint} id={`${inputId}-hint`}>
              ou clique pour parcourir
              {kind === "image" && ", ou colle une image (Ctrl+V)"}
            </span>
          </>
        )}
      </div>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={ACCEPT[kind]}
        className="d-none"
        onChange={(e) => pick(e.target.files?.[0])}
      />
      {file && (
        <button type="button" className={styles.remove} onClick={clear}>
          <i className="bi bi-x-circle me-1" aria-hidden="true"></i>
          Retirer le fichier
        </button>
      )}
      {error && (
        <div className="text-danger small mt-1" role="alert">
          {error}
        </div>
      )}
    </div>
  );
};

export default MediaUploadField;
