import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useAuth } from '@/contexts/AuthContext';
import { useStorefront } from '@/hooks/useStorefront';
import { useHistory } from '@/hooks/useHistory';
import { StorefrontSection, defaultHeroBannerProps, defaultProductGridProps, defaultTestimonialsProps, defaultFeatureCardsProps, defaultContentBlockProps, StorefrontConfig, SectionType, defaultStorefrontConfig } from '@/types/storefront';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import BlockLibrary from '@/components/builder/BlockLibrary';
import { getDefaultBlockContent, getBlockDefinition } from '@/data/blockDefinitions';
import PropertyInspector from '@/components/editor/PropertyInspector';
import ThemePanel from '@/components/editor/ThemePanel';
import PreviewCanvas from '@/components/editor/PreviewCanvas';
import KeyboardShortcutsDialog from '@/components/editor/KeyboardShortcutsDialog';
import {
  ArrowLeft,
  Monitor,
  Tablet,
  Smartphone,
  Save,
  Upload,
  RotateCcw,
  Loader2,
  Layers,
  Palette,
  Undo2,
  Redo2,
} from 'lucide-react';

const Editor = () => {
  const { user, loading: authLoading } = useAuth();
  const { storefront, loading: storefrontLoading, saving, updateDraftConfig, publish, revertToPublished } = useStorefront();
  const navigate = useNavigate();

  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState<'sections' | 'theme'>('sections');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  const {
    state: localConfig,
    setState: setLocalConfig,
    undo,
    redo,
    canUndo,
    canRedo,
    reset: resetHistory,
  } = useHistory<StorefrontConfig>(defaultStorefrontConfig);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor)
  );

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (storefront?.draft_config && !isInitialized) {
      resetHistory(storefront.draft_config);
      setIsInitialized(true);
    }
  }, [storefront?.draft_config, isInitialized, resetHistory]);

  // Keyboard shortcuts for undo/redo
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          redo();
        } else {
          e.preventDefault();
          undo();
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'y') {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  // Auto-save every 30 seconds when there are unsaved changes
  useEffect(() => {
    if (!hasUnsavedChanges || !localConfig) return;

    const autoSaveInterval = setInterval(async () => {
      await updateDraftConfig(localConfig);
      setHasUnsavedChanges(false);
    }, 30000);

    return () => clearInterval(autoSaveInterval);
  }, [hasUnsavedChanges, localConfig, updateDraftConfig]);

  const updateConfig = useCallback((newConfig: StorefrontConfig) => {
    setLocalConfig(newConfig);
    setHasUnsavedChanges(true);
  }, [setLocalConfig]);

  const handleSave = async () => {
    if (localConfig) {
      await updateDraftConfig(localConfig);
      setHasUnsavedChanges(false);
    }
  };

  const handlePublish = async () => {
    if (hasUnsavedChanges && localConfig) {
      await updateDraftConfig(localConfig);
    }
    await publish();
    setHasUnsavedChanges(false);
  };

  const handleRevert = async () => {
    await revertToPublished();
    setHasUnsavedChanges(false);
  };

  const handleAddSection = (type: string) => {
    if (!localConfig) return;

    const getDefaultProps = (sectionType: string) => {
      // Check new block definitions first
      const blockDef = getBlockDefinition(sectionType);
      if (blockDef && Object.keys(blockDef.defaultContent).length > 0) {
        return { ...blockDef.defaultContent };
      }
      
      // Fall back to legacy defaults
      switch (sectionType) {
        case 'hero-banner':
          return { ...defaultHeroBannerProps };
        case 'product-grid':
          return { ...defaultProductGridProps };
        case 'testimonials':
          return { ...defaultTestimonialsProps };
        case 'feature-cards':
          return { ...defaultFeatureCardsProps };
        case 'content-block':
          return { ...defaultContentBlockProps };
        default:
          return { ...defaultHeroBannerProps };
      }
    };

    const newSection: StorefrontSection = {
      id: `section-${Date.now()}`,
      type: type as SectionType,
      props: getDefaultProps(type),
    };

    updateConfig({
      ...localConfig,
      sections: [...localConfig.sections, newSection],
    });

    setSelectedSectionId(newSection.id);
    setActiveTab('sections');
  };

  const handleUpdateSection = (updatedSection: StorefrontSection) => {
    if (!localConfig) return;

    updateConfig({
      ...localConfig,
      sections: localConfig.sections.map((s) =>
        s.id === updatedSection.id ? updatedSection : s
      ),
    });
  };

  const handleDeleteSection = (id: string) => {
    if (!localConfig) return;

    updateConfig({
      ...localConfig,
      sections: localConfig.sections.filter((s) => s.id !== id),
    });

    if (selectedSectionId === id) {
      setSelectedSectionId(null);
    }
  };

  const handleDuplicateSection = (id: string) => {
    if (!localConfig) return;

    const sectionIndex = localConfig.sections.findIndex((s) => s.id === id);
    if (sectionIndex === -1) return;

    const originalSection = localConfig.sections[sectionIndex];
    const duplicatedSection: StorefrontSection = {
      id: `section-${Date.now()}`,
      type: originalSection.type,
      props: JSON.parse(JSON.stringify(originalSection.props)),
    };

    const newSections = [
      ...localConfig.sections.slice(0, sectionIndex + 1),
      duplicatedSection,
      ...localConfig.sections.slice(sectionIndex + 1),
    ];

    updateConfig({
      ...localConfig,
      sections: newSections,
    });

    setSelectedSectionId(duplicatedSection.id);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || !localConfig) return;

    // Handle new section being added
    if (String(active.id).startsWith('new-')) {
      const sectionType = active.data.current?.sectionType;
      if (sectionType) {
        handleAddSection(sectionType);
      }
      return;
    }

    // Handle reordering
    if (active.id !== over.id) {
      const oldIndex = localConfig.sections.findIndex((s) => s.id === active.id);
      const newIndex = localConfig.sections.findIndex((s) => s.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        updateConfig({
          ...localConfig,
          sections: arrayMove(localConfig.sections, oldIndex, newIndex),
        });
      }
    }
  };

  const selectedSection = localConfig?.sections.find((s) => s.id === selectedSectionId) || null;

  if (authLoading || storefrontLoading || !isInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="flex h-screen flex-col bg-background">
        {/* Header */}
        <header className="flex h-14 items-center justify-between border-b bg-background px-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Dashboard
            </Button>
            <div className="h-6 w-px bg-border" />
            <span className="font-medium">{storefront?.name || 'My Store'}</span>
            {hasUnsavedChanges && (
              <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">
                Unsaved changes
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Device Preview */}
            <div className="flex items-center gap-1 bg-muted rounded-md p-1">
              <Button
                variant={deviceMode === 'desktop' ? 'secondary' : 'ghost'}
                size="icon"
                className="h-7 w-7"
                onClick={() => setDeviceMode('desktop')}
              >
                <Monitor className="h-4 w-4" />
              </Button>
              <Button
                variant={deviceMode === 'tablet' ? 'secondary' : 'ghost'}
                size="icon"
                className="h-7 w-7"
                onClick={() => setDeviceMode('tablet')}
              >
                <Tablet className="h-4 w-4" />
              </Button>
              <Button
                variant={deviceMode === 'mobile' ? 'secondary' : 'ghost'}
                size="icon"
                className="h-7 w-7"
                onClick={() => setDeviceMode('mobile')}
              >
                <Smartphone className="h-4 w-4" />
              </Button>
            </div>

            <div className="h-6 w-px bg-border" />

            {/* Undo/Redo */}
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={undo}
                disabled={!canUndo}
                title="Undo (Ctrl+Z)"
              >
                <Undo2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={redo}
                disabled={!canRedo}
                title="Redo (Ctrl+Shift+Z)"
              >
                <Redo2 className="h-4 w-4" />
              </Button>
              <KeyboardShortcutsDialog />
            </div>

            <div className="h-6 w-px bg-border" />

            {/* Actions */}
            {storefront?.is_published && (
              <Button variant="outline" size="sm" onClick={handleRevert} disabled={saving}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Revert
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={handleSave} disabled={saving || !hasUnsavedChanges}>
              {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
              Save
            </Button>
            <Button size="sm" onClick={handlePublish} disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Upload className="h-4 w-4 mr-2" />}
              Publish
            </Button>
          </div>
        </header>

        {/* Main Editor */}
        <ResizablePanelGroup direction="horizontal" className="flex-1">
          {/* Left Sidebar */}
          <ResizablePanel defaultSize={20} minSize={15} maxSize={30}>
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'sections' | 'theme')} className="h-full flex flex-col">
              <TabsList className="mx-4 mt-4 grid grid-cols-2">
                <TabsTrigger value="sections">
                  <Layers className="h-4 w-4 mr-2" />
                  Sections
                </TabsTrigger>
                <TabsTrigger value="theme">
                  <Palette className="h-4 w-4 mr-2" />
                  Theme
                </TabsTrigger>
              </TabsList>
              <TabsContent value="sections" className="flex-1 mt-0 overflow-hidden">
                <BlockLibrary onAddSection={handleAddSection} />
              </TabsContent>
              <TabsContent value="theme" className="flex-1 mt-0">
                <ThemePanel
                  theme={localConfig.theme}
                  branding={localConfig.branding}
                  onUpdateTheme={(theme) => updateConfig({ ...localConfig, theme })}
                  onUpdateBranding={(branding) => updateConfig({ ...localConfig, branding })}
                />
              </TabsContent>
            </Tabs>
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Center - Preview Canvas */}
          <ResizablePanel defaultSize={55}>
            <div className="h-full overflow-auto bg-muted/50 p-4">
              <SortableContext
                items={localConfig.sections.map((s) => s.id)}
                strategy={verticalListSortingStrategy}
              >
                <PreviewCanvas
                  config={localConfig}
                  selectedSectionId={selectedSectionId}
                  onSelectSection={setSelectedSectionId}
                  deviceMode={deviceMode}
                />
              </SortableContext>
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Right Sidebar - Property Inspector */}
          <ResizablePanel defaultSize={25} minSize={20} maxSize={35}>
            <PropertyInspector
              section={selectedSection}
              onUpdate={handleUpdateSection}
              onDelete={handleDeleteSection}
              onDuplicate={handleDuplicateSection}
              onClose={() => setSelectedSectionId(null)}
            />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      <DragOverlay>
        {/* Overlay for dragging */}
      </DragOverlay>
    </DndContext>
  );
};

export default Editor;
