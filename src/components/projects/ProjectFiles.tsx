import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, Image, FileCode, Download, Upload, Trash2, Plus } from 'lucide-react';
import { ProjectFile } from '../../types';

export const ProjectFiles: React.FC<{ projectId?: string }> = ({ projectId }) => {
  const { selectedProject, addToast } = useApp();
  const [files, setFiles] = useState<ProjectFile[]>(selectedProject?.files || [
    {
      id: 'f-1',
      name: 'TaskFlow_DesignSystem_v3.figma',
      size: '18.4 MB',
      type: 'figma',
      uploadedBy: 'Elena Rostova',
      uploadedAt: '2026-07-28',
      version: 'v3.2',
      url: '#',
    },
    {
      id: 'f-2',
      name: 'Architecture_Spec_2026.pdf',
      size: '4.2 MB',
      type: 'pdf',
      uploadedBy: 'Sarah Chen',
      uploadedAt: '2026-07-20',
      version: 'v1.0',
      url: '#',
    },
    {
      id: 'f-3',
      name: 'Gemini_Model_Benchmark.json',
      size: '1.1 MB',
      type: 'code',
      uploadedBy: 'Aisha Patel',
      uploadedAt: '2026-07-30',
      version: 'v2.1',
      url: '#',
    },
  ]);

  const handleUpload = () => {
    const newFile: ProjectFile = {
      id: `f-${Date.now()}`,
      name: 'Sprint_14_Acceptance_Criteria.pdf',
      size: '2.5 MB',
      type: 'pdf',
      uploadedBy: 'Sarah Chen',
      uploadedAt: 'Just now',
      version: 'v1.0',
      url: '#',
    };
    setFiles([newFile, ...files]);
    addToast({
      type: 'success',
      title: 'File Uploaded',
      message: `${newFile.name} added to project attachments.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Upload Dropzone Header */}
      <div
        onClick={handleUpload}
        className="p-8 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-800 hover:border-indigo-500/50 bg-slate-50/50 dark:bg-slate-900/40 text-center cursor-pointer transition-colors"
      >
        <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
          <Upload className="w-6 h-6" />
        </div>
        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          Upload Project Specs & Attachments
        </h4>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Drag and drop Figma designs, PDFs, API specs, or click to browse
        </p>
      </div>

      {/* Files Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Project Deliverable Assets ({files.length})
          </h3>
          <button
            onClick={handleUpload}
            className="px-3 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl"
          >
            Add Asset
          </button>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {files.map((file) => (
            <div key={file.id} className="py-3.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-indigo-500">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100">{file.name}</p>
                  <p className="text-[10px] text-slate-400">
                    {file.size} • Uploaded by {file.uploadedBy} on {file.uploadedAt}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                  {file.version}
                </span>

                <button
                  onClick={() =>
                    addToast({
                      type: 'info',
                      title: 'Downloading Asset',
                      message: `Downloading ${file.name}...`,
                    })
                  }
                  className="p-2 text-slate-400 hover:text-indigo-500 rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
