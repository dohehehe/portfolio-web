"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { useImageUpload } from "@/hooks/useImageUpload";
import { normalizeEditorData } from "@/lib/editorjs/normalizeBlocks";
import styles from "./LogEditor.module.css";

const LOG_IMAGE_UPLOAD_ENDPOINT = "/api/log/upload";

const LogEditor = forwardRef(function LogEditor(
  { data, holderId = "log-editorjs" },
  ref
) {
  const editorInstanceRef = useRef(null);
  const initialDataRef = useRef(data);
  const boundHolderIdRef = useRef(holderId);
  const { uploadImageToServer } = useImageUpload({
    endpoint: LOG_IMAGE_UPLOAD_ENDPOINT,
  });

  if (boundHolderIdRef.current !== holderId) {
    boundHolderIdRef.current = holderId;
    initialDataRef.current = data;
  } else if (initialDataRef.current === undefined && data !== undefined) {
    initialDataRef.current = data;
  }

  useImperativeHandle(ref, () => ({
    save: async () => {
      if (!editorInstanceRef.current) {
        throw new Error("Editor is not ready");
      }

      return editorInstanceRef.current.save();
    },
    isReady: () => editorInstanceRef.current !== null,
  }));

  useEffect(() => {
    let editor = null;
    let cancelled = false;

    const initEditor = async () => {
      try {
        const holder = document.getElementById(holderId);

        if (!holder) {
          console.error("Log editor holder not found:", holderId);
          return;
        }

        holder.innerHTML = "";

        const [
          { default: EditorJS },
          { default: ImageWithInlineCaption },
          { default: ParagraphWithInlineFormat },
        ] = await Promise.all([
          import("@editorjs/editorjs"),
          import("@/components/editor/tools/imageTool"),
          import("@/components/editor/tools/paragraphTool"),
        ]);

        if (cancelled) {
          return;
        }

        editor = new EditorJS({
          holder: holderId,
          placeholder: "내용을 입력하세요...",
          tools: {
            paragraph: {
              class: ParagraphWithInlineFormat,
              inlineToolbar: ["link", "bold", "italic"],
            },
            image: {
              class: ImageWithInlineCaption,
              inlineToolbar: ["link", "bold", "italic"],
              config: {
                captionPlaceholder: "이미지 설명을 입력하세요",
                buttonContent: "이미지 선택",
                features: {
                  border: false,
                  caption: true,
                  background: false,
                },
                uploader: {
                  uploadByFile: async (file) => {
                    try {
                      const result = await uploadImageToServer(file);

                      if (result?.success && result?.file?.url) {
                        return {
                          success: 1,
                          file: {
                            url: result.file.url,
                            width: result.file.width,
                            height: result.file.height,
                          },
                        };
                      }

                      return {
                        success: 0,
                        error: result?.error || "업로드 실패",
                      };
                    } catch (error) {
                      console.error("Log editor image upload failed:", error);
                      return { success: 0, error: error.message };
                    }
                  },
                },
              },
            },
          },
          inlineToolbar: ["link", "bold", "italic"],
          data: normalizeEditorData(initialDataRef.current),
        });

        await editor.isReady;

        if (cancelled) {
          await editor.destroy();
          return;
        }

        editorInstanceRef.current = editor;
      } catch (error) {
        console.error("Log editor initialization failed:", error);
      }
    };

    const timer = setTimeout(initEditor, 100);

    return () => {
      cancelled = true;
      clearTimeout(timer);

      if (
        editorInstanceRef.current &&
        typeof editorInstanceRef.current.destroy === "function"
      ) {
        try {
          editorInstanceRef.current.destroy();
        } catch (error) {
          console.warn("Log editor destroy failed:", error);
        }

        editorInstanceRef.current = null;
      }
    };
  }, [holderId, uploadImageToServer]);

  return (
    <div className={styles.wrapper}>
      <div id={holderId} className={styles.holder} suppressHydrationWarning />
    </div>
  );
});

LogEditor.displayName = "LogEditor";

export default LogEditor;
