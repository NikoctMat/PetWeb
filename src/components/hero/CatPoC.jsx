import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, FileUp, AlertTriangle } from 'lucide-react';
import { CatCanvas } from './CatCanvas';
import { clinicConfig } from '../../config/clinicConfig';

/**
 * Isolated Proof-of-Concept view (?poc=cat) to inspect and validate
 * licensed .glb cat assets, head/neck rigging, animations, and pointer tracking
 * before promoting the asset to the main Hero.
 */
export function CatPoC() {
  const [modelUrl, setModelUrl] = useState(clinicConfig.model3d.glbPath);
  const [inspection, setInspection] = useState(null);
  const [fileName, setFileName] = useState('Default (/models/cat.glb)');

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setModelUrl(blobUrl);
    setFileName(file.name);
    setInspection(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF7EF] px-6 py-8 text-[#171717]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <a
              href="/"
              className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#71685E] hover:text-[#171717]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to PawCare Homepage
            </a>
            <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              3D Cat Rigging &amp; Pointer-Tracking PoC
            </h1>
            <p className="mt-1 text-sm text-[#71685E]">
              Load a commercially licensed <code className="rounded bg-[#E8E0D3]/60 px-1.5 py-0.5">.glb</code> to verify head/neck bones, idle animation, and cursor tracking.
            </p>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F07816] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#D96508]">
            <FileUp className="h-4 w-4" />
            Test Local .GLB File
            <input
              type="file"
              accept=".glb,.gltf"
              onChange={handleFileSelect}
              className="sr-only"
            />
          </label>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="h-[460px] rounded-3xl border border-[#E8E0D3] bg-white p-2 shadow-sm lg:col-span-8">
            <CatCanvas modelUrl={modelUrl} onInspect={setInspection} />
          </div>

          <aside className="rounded-3xl border border-[#E8E0D3] bg-white p-6 shadow-sm lg:col-span-4">
            <h2 className="font-display text-lg font-bold">Model Inspection</h2>
            <p className="mt-1 text-xs text-[#71685E]">Source: {fileName}</p>

            {!inspection ? (
              <div className="mt-6 rounded-2xl border border-dashed border-[#E8E0D3] bg-[#FAF7EF] p-4 text-sm text-[#71685E]">
                No GLB scene inspected yet. Place a file at{' '}
                <code className="font-medium text-[#171717]">public/models/cat.glb</code> or click{' '}
                <strong>Test Local .GLB File</strong> above.
              </div>
            ) : (
              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-center justify-between rounded-xl bg-[#FAF7EF] px-3.5 py-2.5">
                  <span className="text-[#71685E]">Head Bone</span>
                  {inspection.headBoneName ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      {inspection.headBoneName}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-medium text-amber-700">
                      <AlertTriangle className="h-4 w-4" />
                      Not detected
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between rounded-xl bg-[#FAF7EF] px-3.5 py-2.5">
                  <span className="text-[#71685E]">Neck Bone</span>
                  {inspection.neckBoneName ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      {inspection.neckBoneName}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-medium text-amber-700">
                      <AlertTriangle className="h-4 w-4" />
                      Not detected
                    </span>
                  )}
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#71685E]">
                    Animations ({inspection.animations.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {inspection.animations.length > 0 ? (
                      inspection.animations.map((name) => (
                        <span
                          key={name}
                          className="rounded-full bg-[#DDF0DF] px-2.5 py-0.5 text-xs font-medium text-[#171717]"
                        >
                          {name}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-[#71685E]">None (procedural breathing active)</span>
                    )}
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#71685E]">
                    Skeleton Bones ({inspection.boneCount})
                  </p>
                  <div className="max-h-40 overflow-y-auto rounded-xl border border-[#E8E0D3] bg-[#FAF7EF] p-2.5 font-mono text-xs text-[#71685E]">
                    {inspection.boneNames.length > 0
                      ? inspection.boneNames.join(', ')
                      : 'No skinned bones found'}
                  </div>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
