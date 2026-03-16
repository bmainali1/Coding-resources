"use client";

import { useState, useMemo } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ResourceCard } from "@/components/resource-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter, X, BookOpen } from "lucide-react";
import resourcesData from "@/lib/resources.json";

type Resource = {
  id: string;
  name: string;
  description: string;
  url: string;
  category: string;
  level: string;
  tags: string[];
  type: string;
  free: boolean;
  featured?: boolean;
};

const allCategories = [
  "All Categories",
  "Web Development",
  "Programming Fundamentals",
  "Version Control",
  "Backend Development",
  "Database",
  "DevOps & Cloud",
  "Computer Science",
  "Career",
];

const allLevels = ["All Levels", "beginner", "intermediate", "advanced"];

const allTypes = [
  "All Types",
  "course",
  "tutorial",
  "documentation",
  "practice",
  "youtube",
  "book",
  "tool",
  "community",
];

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");
  const [selectedType, setSelectedType] = useState("All Types");
  const [showFreeOnly, setShowFreeOnly] = useState(false);

  const resources = resourcesData.resources as Resource[];

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      const matchesSearch =
        searchQuery === "" ||
        resource.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesCategory =
        selectedCategory === "All Categories" ||
        resource.category === selectedCategory;

      const matchesLevel =
        selectedLevel === "All Levels" || resource.level === selectedLevel;

      const matchesType =
        selectedType === "All Types" || resource.type === selectedType;

      const matchesFree = !showFreeOnly || resource.free;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesLevel &&
        matchesType &&
        matchesFree
      );
    });
  }, [
    resources,
    searchQuery,
    selectedCategory,
    selectedLevel,
    selectedType,
    showFreeOnly,
  ]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All Categories");
    setSelectedLevel("All Levels");
    setSelectedType("All Types");
    setShowFreeOnly(false);
  };

  const hasActiveFilters =
    searchQuery ||
    selectedCategory !== "All Categories" ||
    selectedLevel !== "All Levels" ||
    selectedType !== "All Types" ||
    showFreeOnly;

  const getLevelColor = (level: string) => {
    switch (level) {
      case "beginner":
        return "bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300";
      case "intermediate":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300";
      case "advanced":
        return "bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main>
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container mx-auto px-4 py-12 md:py-16">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center justify-center p-3 rounded-xl bg-primary/10 mb-4">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4 text-balance">
                All Resources
              </h1>
              <p className="text-lg text-muted-foreground">
                Browse our complete collection of {resources.length}+ curated
                free coding resources. Filter by level, category, or search for
                specific topics.
              </p>
            </div>
          </div>
        </section>

        {/* Filters Section */}
        <section className="border-b border-border bg-card/50 sticky top-0 z-10 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search resources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filter Row */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Filter className="h-4 w-4" />
                  <span>Filters:</span>
                </div>

                <Select
                  value={selectedCategory}
                  onValueChange={setSelectedCategory}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {allCategories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Level" />
                  </SelectTrigger>
                  <SelectContent>
                    {allLevels.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level === "All Levels"
                          ? level
                          : level.charAt(0).toUpperCase() + level.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {allTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type === "All Types"
                          ? type
                          : type.charAt(0).toUpperCase() + type.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button
                  variant={showFreeOnly ? "default" : "outline"}
                  size="sm"
                  onClick={() => setShowFreeOnly(!showFreeOnly)}
                >
                  Free Only
                </Button>

                {hasActiveFilters && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="text-muted-foreground"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Clear
                  </Button>
                )}

                <div className="ml-auto text-sm text-muted-foreground">
                  {filteredResources.length} resources
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            {filteredResources.length === 0 ? (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center p-4 rounded-full bg-muted mb-4">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  No resources found
                </h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or search query
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  Clear all filters
                </Button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredResources.map((resource) => (
                  <ResourceCard
                    key={resource.id}
                    resource={{
                      ...resource,
                      levelColor: getLevelColor(resource.level),
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Quick Level Links */}
        <section className="py-12 border-t border-border bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Browse by Level
              </h2>
              <p className="text-muted-foreground">
                Jump directly to resources for your skill level
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                variant="outline"
                className="gap-2 bg-transparent"
                onClick={() => {
                  setSelectedLevel("beginner");
                  setSelectedCategory("All Categories");
                  setSelectedType("All Types");
                  setSearchQuery("");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <Badge className={getLevelColor("beginner")}>Beginner</Badge>
                {resources.filter((r) => r.level === "beginner").length}{" "}
                resources
              </Button>
              <Button
                variant="outline"
                className="gap-2 bg-transparent"
                onClick={() => {
                  setSelectedLevel("intermediate");
                  setSelectedCategory("All Categories");
                  setSelectedType("All Types");
                  setSearchQuery("");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <Badge className={getLevelColor("intermediate")}>
                  Intermediate
                </Badge>
                {resources.filter((r) => r.level === "intermediate").length}{" "}
                resources
              </Button>
              <Button
                variant="outline"
                className="gap-2 bg-transparent"
                onClick={() => {
                  setSelectedLevel("advanced");
                  setSelectedCategory("All Categories");
                  setSelectedType("All Types");
                  setSearchQuery("");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <Badge className={getLevelColor("advanced")}>Advanced</Badge>
                {resources.filter((r) => r.level === "advanced").length}{" "}
                resources
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
