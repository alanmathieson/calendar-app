"use client";

import { format, isSameDay, isAfter, startOfDay } from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Clock, Calendar } from "lucide-react";
import { CalendarEvent } from "@/lib/types";

interface EventsListProps {
  events: CalendarEvent[];
  selectedDate: Date | null;
  onDeleteEvent: (id: string) => void;
}

export function EventsList({ events, selectedDate, onDeleteEvent }: EventsListProps) {
  const today = startOfDay(new Date());

  // Get events for selected date or upcoming events
  const displayEvents = selectedDate
    ? events.filter((event) => isSameDay(new Date(event.date), selectedDate))
    : events
        .filter((event) =>
          isAfter(new Date(event.date), today) ||
          isSameDay(new Date(event.date), today)
        )
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(0, 10);

  const title = selectedDate
    ? `Events on ${format(selectedDate, "MMM d, yyyy")}`
    : "Upcoming Events";

  return (
    <Card className="backdrop-blur-sm bg-white/90 shadow-xl border-slate-200/50">
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>
          {displayEvents.length === 0
            ? selectedDate
              ? "No events scheduled for this day"
              : "No upcoming events"
            : `${displayEvents.length} event${displayEvents.length !== 1 ? "s" : ""}`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {displayEvents.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No events to display</p>
            </div>
          ) : (
            displayEvents.map((event) => (
              <div
                key={event.id}
                className="group p-4 rounded-lg border border-slate-200 bg-white hover:shadow-md hover:border-blue-300 transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-900 mb-1 truncate">
                      {event.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600 mb-2">
                      <Badge variant="secondary" className="gap-1">
                        <Calendar className="h-3 w-3" />
                        {format(new Date(event.date), "MMM d, yyyy")}
                      </Badge>
                      <Badge variant="outline" className="gap-1">
                        <Clock className="h-3 w-3" />
                        {event.time}
                      </Badge>
                    </div>
                    {event.description && (
                      <p className="text-sm text-slate-600 mt-2 line-clamp-2">
                        {event.description}
                      </p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDeleteEvent(event.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
