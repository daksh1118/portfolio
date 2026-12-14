import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { PORTFOLIO_CONFIG, PROJECTS } from './data/portfolioData';
import { ScreenId } from './types/portfolio';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { CommandPalette } from './components/layout/CommandPalette';
import { SettingsModal } from './components/layout/SettingsModal';
import { Toast } from './components/ui/Toast';
import { OverviewScreen } from './screens/OverviewScreen';
import { AboutScreen } from './screens/AboutScreen';
import { ProjectsScreen } from './screens/ProjectsScreen';
import { ProjectDetailsScreen } from './screens/ProjectDetailsScreen';
import { TechStackScreen } from './screens/TechStackScreen';
import { AchievementsEducationScreen } from './screens/AchievementsEducationScreen';
import { DeveloperWrappedScreen } from './screens/DeveloperWrappedScreen';
import { TerminalScreen } from './screens/TerminalScreen';
import { AssistantScreen } from './screens/AssistantScreen';
import { ContactScreen } from './screens/ContactScreen';

function parseHashState(): { screen: ScreenId; projectId: string } {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('project/')) {
    const id = hash.slice('project/'.length);
    if (PROJECTS.some((p) => p.id === id)) {
      return { screen: 'project-details', projectId: id };
    }
  }
  const validScreens: ScreenId[] = [
    'overview',
    'about',
    'projects',
    'tech-stack',
    'achievements',
    'education',
    'wrapped',
    'terminal',
    'assistant',
    'contact'
  ];
  if (validScreens.includes(hash as ScreenId)) {
    return { screen: hash as ScreenId, projectId: PROJECTS[0].id };
  }
  return { screen: 'overview', projectId: PROJECTS[0].id };
}

export default function App() {
  const initialHash = parseHashState();

  const [activeScreen, setActiveScreen] = useState<ScreenId>(initialHash.screen);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(initialHash.projectId);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('devspace-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {}
    return 'dark';
  });

  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('devspace-sidebar-collapsed') === 'true';
    } catch {
      return false;
    }
  });

  const [recruiterMode, setRecruiterMode] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const mainScrollRef = useRef<HTMLDivElement>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 4200);
  }, []);

  // Sync theme to document attribute & localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('devspace-theme', theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('devspace-sidebar-collapsed', String(sidebarCollapsed));
    } catch {}
  }, [sidebarCollapsed]);

  // Listen to browser hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashState();
      setActiveScreen(next.screen);
      setSelectedProjectId(next.projectId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigateTo = useCallback((screen: ScreenId) => {
    setActiveScreen(screen);
    if (screen !== 'project-details') {
      window.history.replaceState(null, '', `#${screen}`);
    }
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openProject = useCallback((projectId: string) => {
    setSelectedProjectId(projectId);
    setActiveScreen('project-details');
    window.history.replaceState(null, '', `#project/${projectId}`);
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleRecruiterMode = useCallback(() => {
    setRecruiterMode((prev) => {
      const next = !prev;
      if (next && (activeScreen === 'wrapped' || activeScreen === 'terminal' || activeScreen === 'assistant')) {
        setActiveScreen('overview');
        window.history.replaceState(null, '', '#overview');
      }
      showToast(
        next
          ? 'Recruiter Mode enabled — streamlined navigation & resume/projects prioritized.'
          : 'Recruiter Mode disabled — full DEVSPACE workspace restored.'
      );
      return next;
    });
  }, [activeScreen, showToast]);

  const handleDownloadResume = useCallback(() => {
    const { resume } = PORTFOLIO_CONFIG;
    if (resume.available) {
      const a = document.createElement('a');
      a.href = resume.filePath;
      a.download = resume.downloadFilename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      showToast(resume.lastUpdatedNote);
    }
  }, [showToast]);

  const selectedProject =
    PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0];

  const renderScreen = () => {
    switch (activeScreen) {
      case 'overview':
        return (
          <OverviewScreen
            onNavigate={navigateTo}
            onOpenProject={openProject}
            onDownloadResume={handleDownloadResume}
            onShowToast={showToast}
            recruiterMode={recruiterMode}
          />
        );
      case 'about':
        return <AboutScreen />;
      case 'projects':
        return <ProjectsScreen onOpenProject={openProject} />;
      case 'project-details':
        return (
          <ProjectDetailsScreen
            project={selectedProject}
            onBack={() => navigateTo('projects')}
            onOpenProject={openProject}
            onShowToast={showToast}
          />
        );
      case 'tech-stack':
        return <TechStackScreen onOpenProject={openProject} />;
      case 'achievements':
        return (
          <AchievementsEducationScreen
            initialSection="all"
            onOpenProject={openProject}
          />
        );
      case 'education':
        return (
          <AchievementsEducationScreen
            initialSection="education"
            onOpenProject={openProject}
          />
        );
      case 'wrapped':
        return (
          <DeveloperWrappedScreen
            onExit={() => navigateTo('overview')}
            onOpenProject={openProject}
          />
        );
      case 'terminal':
        return (
          <TerminalScreen
            onNavigate={navigateTo}
            onOpenProject={openProject}
            onDownloadResume={handleDownloadResume}
          />
        );
      case 'assistant':
        return (
          <AssistantScreen
            onNavigate={navigateTo}
            onOpenProject={openProject}
          />
        );
      case 'contact':
        return (
          <ContactScreen
            onDownloadResume={handleDownloadResume}
            onShowToast={showToast}
          />
        );
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)]">
        <Sidebar
          activeScreen={activeScreen}
          onNavigate={navigateTo}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          recruiterMode={recruiterMode}
          onOpenSettings={() => setSettingsOpen(true)}
          onDownloadResume={handleDownloadResume}
        />

        <div
          ref={mainScrollRef}
          className="flex min-w-0 flex-1 flex-col md:h-screen md:overflow-y-auto"
        >
          <TopBar
            activeScreen={activeScreen}
            selectedProject={activeScreen === 'project-details' ? selectedProject : null}
            onNavigate={navigateTo}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onOpenCommandPalette={() => setCommandPaletteOpen(true)}
            theme={theme}
            onToggleTheme={toggleTheme}
            recruiterMode={recruiterMode}
            onToggleRecruiterMode={toggleRecruiterMode}
            onOpenSettings={() => setSettingsOpen(true)}
          />

          <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScreen === 'project-details' ? `proj-${selectedProject.id}` : activeScreen}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
              >
                {renderScreen()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        <CommandPalette
          open={commandPaletteOpen}
          onClose={() => setCommandPaletteOpen(false)}
          onNavigate={navigateTo}
          onOpenProject={openProject}
          onDownloadResume={handleDownloadResume}
          onToggleTheme={toggleTheme}
          onToggleRecruiterMode={toggleRecruiterMode}
          onOpenSettings={() => setSettingsOpen(true)}
          theme={theme}
          recruiterMode={recruiterMode}
        />

        <SettingsModal
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          recruiterMode={recruiterMode}
          onToggleRecruiterMode={toggleRecruiterMode}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebarCollapsed={() => setSidebarCollapsed((c) => !c)}
          onDownloadResume={handleDownloadResume}
        />

        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}
