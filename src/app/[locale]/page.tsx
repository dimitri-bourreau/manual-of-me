"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { decompressFromEncodedURIComponent } from "lz-string";
import { MainLayout } from "@/components/layout/main-layout";
import { EditorPanel } from "@/components/editor/editor-panel";
import { PreviewPanel } from "@/components/preview/preview-panel";
import { ExportButton } from "@/components/export/export-button";
import { ShareButton } from "@/components/export/share-button";
import { useManualState } from "@/features/manual/use-manual-state";
import { useExportImage } from "@/features/export/use-export-image";
import { useShareLink } from "@/features/export/use-share-link";
import { ManualData } from "@/features/manual/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslations } from "next-intl";

function HomeContent() {
  const t = useTranslations();
  const [data, setData] = useManualState();
  const [photo, setPhoto] = useState("");
  const { ref, exportAsImage, isExporting } = useExportImage(data.name);
  const { copyShareLink, isCopied } = useShareLink();
  const searchParams = useSearchParams();

  useEffect(() => {
    const compressed = searchParams.get("d");
    if (compressed) {
      try {
        const json = decompressFromEncodedURIComponent(compressed);
        if (json) {
          const parsed = JSON.parse(json);
          setData(parsed);
          window.history.replaceState(
            {},
            "",
            window.location.pathname
          );
        }
      } catch {
        // ignore invalid data
      }
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleChange = (update: Partial<ManualData>) => {
    setData(update);
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="mb-4 flex items-center justify-end gap-2">
          <ShareButton
            isCopied={isCopied}
            onShare={() => copyShareLink(data as ManualData)}
          />
          <ExportButton isExporting={isExporting} onExport={exportAsImage} />
        </div>

        {/* Desktop: side by side */}
        <div className="hidden gap-6 lg:grid lg:grid-cols-2">
          <div className="max-h-[calc(100vh-8rem)] overflow-y-auto rounded-lg border bg-card p-5">
            <EditorPanel
              data={data as ManualData}
              photo={photo}
              onChange={handleChange}
              onPhotoChange={setPhoto}
            />
          </div>
          <div className="max-h-[calc(100vh-8rem)] overflow-y-auto">
            <PreviewPanel
              ref={ref}
              data={data as ManualData}
              photo={photo}
            />
          </div>
        </div>

        {/* Mobile: tabs */}
        <div className="lg:hidden">
          <Tabs defaultValue="editor">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="editor">{t("editor.title")}</TabsTrigger>
              <TabsTrigger value="preview">{t("preview.title")}</TabsTrigger>
            </TabsList>
            <TabsContent value="editor" className="mt-4">
              <div className="rounded-lg border bg-card p-4">
                <EditorPanel
                  data={data as ManualData}
                  photo={photo}
                  onChange={handleChange}
                  onPhotoChange={setPhoto}
                />
              </div>
            </TabsContent>
            <TabsContent value="preview" className="mt-4">
              <PreviewPanel
                ref={ref}
                data={data as ManualData}
                photo={photo}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}

export default function HomePage() {
  return (
    <Suspense>
      <HomeContent />
    </Suspense>
  );
}
