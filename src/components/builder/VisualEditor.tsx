'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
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
// import { useAuth } from '@/contexts/AuthContext'; // Removed, handled by Next.js layout/middleware usually, or we trust user is present if they reached this page
import { useStorefront } from '@/hooks/useStorefront';
import { useHistory } from '@/hooks/useHistory';
import { StorefrontSection, defaultHeroBannerProps, defaultProductGridProps, defaultTestimonialsProps, defaultFeatureCardsProps, defaultContentBlockProps, StorefrontConfig, SectionType, defaultStorefrontConfig } from '@/types/storefront';
import { LayoutConfig, TypographyScheme, DEFAULT_LAYOUT, DEFAULT_TYPOGRAPHY } from '@/types/theme';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import BlockLibrary from '@/components/builder/BlockLibrary';
import { getBlockDefinition } from '@/lib/builder/blockDefinitions';
import PropertyInspector from '@/components/builder/editor/PropertyInspector';
import ThemePanel from '@/components/builder/editor/ThemePanel';
import PreviewCanvas from '@/components/builder/editor/PreviewCanvas';
import KeyboardShortcutsDialog from '@/components/builder/editor/KeyboardShortcutsDialog';
import TemplatePicker from '@/components/builder/TemplatePicker';
import { applyTemplate } from '@/lib/builder/templateUtils';
import { StorefrontTemplate } from '@/lib/builder/templates';
import { Dialog, DialogContent } from '@/components/ui/dialog';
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
  ExternalLink,
  Sparkles,
} from 'lucide-react';

const VisualEditor = () => {
  // const { user, loading: authLoading } = useAuth(); // Skipping auth hook for now
  const { storefront, loading: storefrontLoading, saving, updateDraftConfig, publish, revertToPublished, refetch } = useStorefront();
  const router = useRouter();

  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState<'sections' | 'theme'>('sections');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [showTemplatePicker, setShowTemplatePicker] = useState(false);

  // Trigger fetch on mount
  useEffect(() => {
    refetch();
  }, [refetch]);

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
    if (storefront?.draft_config && !isInitialized) {
      requestAnimationFrame(() => {
        resetHistory(storefront.draft_config!);
        setIsInitialized(true);
        
        // Auto-show template picker if storefront is empty
        if (storefront.draft_config.sections.length === 0) {
          setShowTemplatePicker(true);
        }
      });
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

  const handleApplyTemplate = (template: StorefrontTemplate) => {
    if (!localConfig) return;
    const newConfig = applyTemplate(template, localConfig);
    updateConfig(newConfig);
    setShowTemplatePicker(false);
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

    const sectionToDuplicate = localConfig.sections.find((s) => s.id === id);
    if (!sectionToDuplicate) return;

    const duplicatedSection: StorefrontSection = {
      ...sectionToDuplicate,
      id: `section-${Date.now()}`,
      // Deep clone the props to avoid reference issues
      props: JSON.parse(JSON.stringify(sectionToDuplicate.props)),
    };

    // Insert the duplicated section right after the original
    const originalIndex = localConfig.sections.findIndex((s) => s.id === id);
    const newSections = [...localConfig.sections];
    newSections.splice(originalIndex + 1, 0, duplicatedSection);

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

  const handleMoveSection = (id: string, direction: 'up' | 'down') => {
    if (!localConfig) return;
    const index = localConfig.sections.findIndex((s) => s.id === id);
    if (index === -1) return;
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= localConfig.sections.length) return;
    updateConfig({
      ...localConfig,
      sections: arrayMove(localConfig.sections, index, newIndex),
    });
  };

  const selectedSection = localConfig?.sections.find((s) => s.id === selectedSectionId) || null;

  if (storefrontLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // If localConfig is still default due to loading race condition or null, check if we should show something else
  if (!isInitialized && !storefrontLoading && storefront) {
    // Should be initialized by effect, but as backup
    return <div className="flex min-h-screen items-center justify-center">Initializing...</div>;
  }
  
  // If failed to load
  if (!storefront && !storefrontLoading) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4">
             <p>Failed to load storefront configuration.</p>
             <Button onClick={() => refetch()}>Retry</Button>
        </div>
      )
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="flex h-screen flex-col bg-background">
        {/* Header */}
        <header className="flex h-14 items-center justify-between border-b bg-background px-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.push('/dashboard/business')}>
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

            {/* Templates */}
            <Button variant="outline" size="sm" onClick={() => setShowTemplatePicker(true)} className="gap-2">
              <Sparkles className="h-4 w-4" />
              Templates
            </Button>

            <div className="h-6 w-px bg-border" />
            
            {storefront?.username && (
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8" 
                onClick={() => window.open(`/shops/${storefront.slug || storefront.username}`, '_blank')}
                title="View Live Shop"
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
            )}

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
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'sections' | 'theme')} className="h-[calc(100vh-3.5rem)] flex flex-col">
              <TabsList className="mx-4 mt-4 grid grid-cols-2 shrink-0">
                <TabsTrigger value="sections">
                  <Layers className="h-4 w-4 mr-2" />
                  Sections
                </TabsTrigger>
                <TabsTrigger value="theme">
                  <Palette className="h-4 w-4 mr-2" />
                  Theme
                </TabsTrigger>
              </TabsList>
              <TabsContent value="sections" className="flex-1 mt-0 overflow-hidden min-h-0">
                <BlockLibrary onAddSection={handleAddSection} />
              </TabsContent>
              <TabsContent value="theme" className="flex-1 mt-0 overflow-y-auto min-h-0">
                <ThemePanel
                  theme={localConfig.theme}
                  branding={localConfig.branding}
                  layout={localConfig.layout || DEFAULT_LAYOUT}
                  extendedTypography={localConfig.extendedTypography || DEFAULT_TYPOGRAPHY}
                  onUpdateTheme={(theme) => updateConfig({ ...localConfig, theme })}
                  onUpdateBranding={(branding) => updateConfig({ ...localConfig, branding })}
                  onUpdateLayout={(layout) => updateConfig({ ...localConfig, layout })}
                  onUpdateExtendedTypography={(extendedTypography) => updateConfig({ ...localConfig, extendedTypography })}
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
                  onDuplicateSection={handleDuplicateSection}
                  onDeleteSection={handleDeleteSection}
                  onMoveSection={handleMoveSection}
                  totalSections={localConfig.sections.length}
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

      {/* Template Picker Dialog */}
      <Dialog open={showTemplatePicker} onOpenChange={setShowTemplatePicker}>
        <DialogContent className="max-w-5xl max-h-[85vh] overflow-y-auto">
          <TemplatePicker
            onSelectTemplate={handleApplyTemplate}
            onClose={() => setShowTemplatePicker(false)}
          />
        </DialogContent>
      </Dialog>
    </DndContext>
  );
};

export default VisualEditor;
