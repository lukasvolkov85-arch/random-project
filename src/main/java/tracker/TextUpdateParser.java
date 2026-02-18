package tracker;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.Objects;

/**
 * Parses SMS messages into structured assignment records.
 *
 * Expected format:
 * CLASS | Assignment title | YYYY-MM-DD | status
 */
public final class TextUpdateParser {
    public Assignment parse(String incomingText) {
        Objects.requireNonNull(incomingText, "incomingText cannot be null");

        String[] chunks = incomingText.split("\\|");
        if (chunks.length != 4) {
            throw new IllegalArgumentException("Expected 4 fields: CLASS | Title | YYYY-MM-DD | status");
        }

        String course = chunks[0].trim();
        String title = chunks[1].trim();
        String dueRaw = chunks[2].trim();
        String status = chunks[3].trim();

        if (course.isEmpty() || title.isEmpty() || status.isEmpty()) {
            throw new IllegalArgumentException("Course, title, and status cannot be empty");
        }

        try {
            LocalDate dueDate = LocalDate.parse(dueRaw);
            return new Assignment(course, title, dueDate, status);
        } catch (DateTimeParseException exception) {
            throw new IllegalArgumentException("Deadline must match YYYY-MM-DD", exception);
        }
    }

    public record Assignment(String course, String title, LocalDate dueDate, String status) {}
}
