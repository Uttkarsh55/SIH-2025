import { useState } from 'react';
import { Bell, User, Globe, LogIn, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import agricultureHero from '@/assets/agriculture-hero.jpg';

interface DashboardHeaderProps {
  currentLanguage: string;
  onLanguageChange: (lang: string) => void;
  translations: any;
}

export const DashboardHeader = ({ currentLanguage, onLanguageChange, translations }: DashboardHeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'sik', name: 'ལེགས་ཤོམ།', flag: '🏔️' }
  ];

  return (
    <header className="bg-card/80 backdrop-blur-lg border-b border-border/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
              <img 
                src={agricultureHero} 
                alt="Smart Agriculture" 
                className="w-8 h-8 object-cover rounded-lg"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                {translations.title || 'Smart Agriculture Dashboard'}
              </h1>
              <p className="text-sm text-muted-foreground">
                {translations.subtitle || 'Real-time Farm Monitoring System'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="ghost" size="sm" className="nav-button">
              <LogIn className="w-4 h-4" />
              {translations.login || 'Login'}
            </Button>

            {/* Language Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="nav-button">
                  <Globe className="w-4 h-4" />
                  {languages.find(lang => lang.code === currentLanguage)?.flag}
                  <span className="hidden sm:inline ml-1">
                    {languages.find(lang => lang.code === currentLanguage)?.name}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => onLanguageChange(lang.code)}
                    className={`cursor-pointer ${currentLanguage === lang.code ? 'bg-primary/10' : ''}`}
                  >
                    <span className="mr-2">{lang.flag}</span>
                    {lang.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="sm" className="nav-button relative">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full text-xs flex items-center justify-center text-destructive-foreground">
                3
              </span>
            </Button>

            <Button variant="ghost" size="sm" className="nav-button">
              <User className="w-4 h-4" />
              {translations.profile || 'Profile'}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="lg:hidden nav-button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="w-4 h-4" />
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-border/50 pt-4">
            <div className="flex flex-col gap-2">
              <Button variant="ghost" size="sm" className="justify-start nav-button">
                <LogIn className="w-4 h-4" />
                {translations.login || 'Login'}
              </Button>
              <div className="flex items-center gap-2">
                {languages.map((lang) => (
                  <Button
                    key={lang.code}
                    variant="ghost"
                    size="sm"
                    className={`nav-button ${currentLanguage === lang.code ? 'bg-primary/10' : ''}`}
                    onClick={() => onLanguageChange(lang.code)}
                  >
                    {lang.flag} {lang.name}
                  </Button>
                ))}
              </div>
              <Button variant="ghost" size="sm" className="justify-start nav-button relative">
                <Bell className="w-4 h-4" />
                {translations.notifications || 'Notifications'}
                <span className="ml-2 w-5 h-5 bg-destructive rounded-full text-xs flex items-center justify-center text-destructive-foreground">
                  3
                </span>
              </Button>
              <Button variant="ghost" size="sm" className="justify-start nav-button">
                <User className="w-4 h-4" />
                {translations.profile || 'Profile'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};