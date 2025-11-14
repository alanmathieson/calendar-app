"use client";

import { useState } from "react";
import { Plus, Sparkles } from "lucide-react";
import { CalendarView } from "@/components/calendar-view";
import { EventDialog } from "@/components/event-dialog";
import { EventsList } from "@/components/events-list";
import { Button } from "@/components/ui/button";
import { CalendarEvent } from "@/lib/types";

export default function Home() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
  };

  const handleSaveEvent = (event: Omit<CalendarEvent, "id">) => {
    const newEvent: CalendarEvent = {
      ...event,
      id: Math.random().toString(36).substring(7),
    };
    setEvents([...events, newEvent]);
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter((event) => event.id !== id));
  };

  const handleAddEvent = () => {
    if (!selectedDate) {
      setSelectedDate(new Date());
    }
    setDialogOpen(true);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto p-4 md:p-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2 flex items-center gap-3">
                <Sparkles className="h-8 w-8 md:h-10 md:w-10 text-blue-500" />
                Calendar
              </h1>
              <p className="text-slate-600 text-sm md:text-base">
                Organize your schedule with elegance
              </p>
            </div>
            <Button
              onClick={handleAddEvent}
              size="lg"
              className="shadow-lg hover:shadow-xl transition-all duration-200 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Event
            </Button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <CalendarView
              currentMonth={currentMonth}
              onMonthChange={setCurrentMonth}
              events={events}
              onDateClick={handleDateClick}
              selectedDate={selectedDate}
            />
          </div>

          {/* Events List - Takes 1 column on large screens */}
          <div className="lg:col-span-1">
            <EventsList
              events={events}
              selectedDate={selectedDate}
              onDeleteEvent={handleDeleteEvent}
            />
          </div>
        </div>

        {/* Event Dialog */}
        <EventDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          selectedDate={selectedDate}
          onSaveEvent={handleSaveEvent}
        />
      </div>
    </main>
  );
}
