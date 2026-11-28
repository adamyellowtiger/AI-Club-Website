import CategoryBadge from "../components/CategoryBadge";
import { ArrowUpRight, CalendarDays, MapPin, Clock } from "lucide-react";
import {
  nextMeeting,
  previousMeeting,
  followingMeeting,
  currentPhase,
} from "../data/roadmap";
import { formatDate, site, siteNotice } from "../data/site";
import MeetingResources from "../components/MeetingResources";
export default function MeetingsSection() {
  return (
    <section id="meetings">
      <div className="section-shell meeting-shell">
        {siteNotice.enabled && (
          <aside className={`site-notice notice-${siteNotice.tone ?? "info"}`}>
            <strong>{siteNotice.label}</strong> {siteNotice.message}
          </aside>
        )}
        {nextMeeting && (
          <aside className="site-notice notice-event">
            <strong>Next meeting: {nextMeeting.title}.</strong>{" "}
            {nextMeeting.date
              ? formatDate(nextMeeting.date)
              : "Date awaiting confirmation"}{" "}
            · {nextMeeting.room ?? site.room} · {nextMeeting.time ?? site.time}.
            Check the club channels for the confirmed announcement.
          </aside>
        )}
        <div className="next-meeting">
          <div className="next-context">
            <p className="eyebrow">At the club</p>
            <h2>
              {nextMeeting?.status === "current"
                ? "This week at AI Club"
                : "Up next"}
            </h2>
            <p>{currentPhase?.title ?? "The year in review"}</p>
            <a href="#/join">
              Get meeting announcements <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="next-topic">
            {nextMeeting ? (
              <>
                <div className="meeting-meta">
                  Meeting {String(nextMeeting.number).padStart(2, "0")} ·{" "}
                  <CategoryBadge category={nextMeeting.category} />
                  <span className="pill">
                    {nextMeeting.status === "current"
                      ? "Current"
                      : nextMeeting.date
                        ? "Upcoming"
                        : "Date awaiting confirmation"}
                  </span>
                </div>
                <h3>{nextMeeting.title}</h3>
                <p>{nextMeeting.summary}</p>
                {nextMeeting.visual && (
                  <figure className="descent-figure">
                    <img
                      src={`${import.meta.env.BASE_URL}${nextMeeting.visual}`}
                      alt="A point takes successively smaller steps down a loss curve toward its minimum."
                      width={640}
                      height={330}
                    />
                    <figcaption>
                      Predict → measure loss → adjust → repeat.
                    </figcaption>
                  </figure>
                )}
                <div className="next-facts">
                  <span>
                    <CalendarDays />
                    <strong>
                      <time dateTime={nextMeeting.date}>
                        {nextMeeting.date
                          ? formatDate(nextMeeting.date)
                          : "Date awaiting confirmation"}
                      </time>
                    </strong>
                  </span>
                  <span>
                    <MapPin />
                    <strong>{nextMeeting.room ?? site.room}</strong>
                  </span>
                  <span>
                    <Clock />
                    {nextMeeting.time ?? site.time}
                    {nextMeeting.duration && ` · ${nextMeeting.duration}`}
                  </span>
                </div>
                {nextMeeting.leader && <p>Led by {nextMeeting.leader}</p>}
                {nextMeeting.preparation && (
                  <p>Prepare: {nextMeeting.preparation}</p>
                )}
                {nextMeeting.topics && (
                  <details className="meeting-details">
                    <summary>What we’ll explore</summary>
                    <ul className="meeting-topics">
                      {nextMeeting.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </details>
                )}
                <MeetingResources meeting={nextMeeting} />
                <a
                  className="text-link"
                  href={`#/program/meeting-${nextMeeting.number}`}
                >
                  Explore this meeting <ArrowUpRight size={16} />
                </a>
              </>
            ) : (
              <>
                <h3>Program complete</h3>
                <p>
                  Revisit the year’s lessons and experiments in the roadmap.
                </p>
                <a className="text-link" href="#/program">
                  Explore the program
                </a>
              </>
            )}
          </div>
        </div>
        <div className="meeting-neighbours">
          <span>
            <strong>Previously</strong>{" "}
            {previousMeeting ? (
              <a href={`#/program/meeting-${previousMeeting.number}`}>
                {previousMeeting.title}
              </a>
            ) : (
              "No 2026–27 completions posted yet"
            )}
          </span>
          <span>
            <strong>Project update</strong>
            <a href="#/meetings/classifier-retraining">
              Rock-paper-scissors retraining <ArrowUpRight size={14} />
            </a>
          </span>
          {followingMeeting && (
            <span>
              <strong>Next topic</strong>{" "}
              <a href={`#/program/meeting-${followingMeeting.number}`}>
                {followingMeeting.title} <ArrowUpRight size={14} />
              </a>
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
