import type { ReactNode } from "react";
import type { Preview } from "@/data/content";

/* Small drawn versions of each app. Sizes are in em, so a preview scales as one piece. */

const Dish = ({ plate, food, top }: { plate: string; food: string; top: string }) => (
  <svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice">
    <rect width="120" height="80" fill={plate} />
    <ellipse cx="62" cy="49" rx="42" ry="25" fill="#0003" />
    <ellipse cx="60" cy="43" rx="42" ry="26" fill="#fff" />
    <ellipse cx="60" cy="42" rx="31" ry="18" fill={food} />
    <path d="M38 42q8 -15 22 -10t24 4q-6 15 -22 14t-24 -8" fill={top} />
    <circle cx="52" cy="38" r="3.5" fill="#3f9b4b" />
    <circle cx="68" cy="46" r="3" fill="#3f9b4b" />
    <circle cx="72" cy="36" r="2.5" fill="#fff" />
  </svg>
);

const PREVIEWS: Record<Preview, ReactNode> = {
  notes: (
    <>
      <div className="ui notes">
        <aside>
          <b>AI Notes</b>
          <span className="on">Photosynthesis</span>
          <span>Newton&apos;s laws</span>
          <span>World War I</span>
          <span>Cell division</span>
          <small>42 credits left</small>
        </aside>
        <div className="page">
          <h4>Photosynthesis</h4>
          <p>Plants turn <mark>light, water and CO₂</mark> into sugar and oxygen.</p>
          <p>It happens in the chloroplast, in two stages.</p>
          <svg viewBox="0 0 300 92">
            <path d="M62 46H118M182 46H238" stroke="#26130b" strokeWidth="3" strokeDasharray="6 5" />
            <circle cx="34" cy="46" r="30" fill="#ffc94d" />
            <circle cx="150" cy="46" r="34" fill="#58b368" />
            <circle cx="266" cy="46" r="30" fill="#ff8f6b" />
            <g fontSize="14" fontWeight="700" textAnchor="middle" fill="#26130b">
              <text x="34" y="51">Light</text><text x="150" y="51">Leaf</text><text x="266" y="51">Sugar</text>
            </g>
          </svg>
        </div>
      </div>
      <div className="chip a">Notes ready</div>
      <div className="chip b">Payment by Stripe</div>
    </>
  ),
  chat: (
    <>
      <div className="ui chat">
        <aside>
          {[["A", "Ayesha", "typing…"], ["B", "Bilal", "See you at 5"], ["H", "Hamza", "Sent a photo"], ["S", "Sana", "Thank you!"]].map(
            ([initial, name, last], i) => (
              <div className={i ? "" : "on"} key={name}>
                <i>{initial}</i><span><b>{name}</b><small>{last}</small></span>
              </div>
            ),
          )}
        </aside>
        <div className="thread">
          <p>Is the demo working?</p>
          <p className="me">Yes, messages arrive instantly now</p>
          <p className="photo">
            <svg viewBox="0 0 160 80">
              <rect width="160" height="80" fill="#ffb489" /><circle cx="112" cy="36" r="15" fill="#fff0d0" />
              <path d="M0 60Q40 22 84 56T160 48V80H0Z" fill="#c4553a" /><path d="M0 70Q60 48 160 70V80H0Z" fill="#6e2a20" />
            </svg>
          </p>
          <p className="me">Great shot!</p>
          <p className="typing" aria-hidden="true"><i /><i /><i /></p>
        </div>
      </div>
      <div className="chip a">Ayesha is online</div>
    </>
  ),
  recipes: (
    <>
      <div className="ui recipes">
        <header><b>My recipes</b><span className="on">All</span><span>Dinner</span><span>Dessert</span><span>Quick</span></header>
        <div className="dishes">
          <figure><Dish plate="#c4432b" food="#e9a13b" top="#b5541f" /><figcaption>Chicken karahi</figcaption></figure>
          <figure><Dish plate="#2f5d50" food="#f3d47c" top="#d98a2b" /><figcaption>Biryani</figcaption></figure>
          <figure><Dish plate="#274b7a" food="#f6efe0" top="#e3c9a0" /><figcaption>Kheer</figcaption></figure>
          <figure><Dish plate="#7a3048" food="#a8c957" top="#6f9c3a" /><figcaption>Green salad</figcaption></figure>
        </div>
      </div>
      <div className="chip a">
        <svg viewBox="0 0 24 24"><path d="M12 21C-4 10 4 1 12 7C20 1 28 10 12 21Z" fill="#ff4f2e" /></svg>
        Added to favourites
      </div>
    </>
  ),
  vault: (
    <>
      <div className="ui vault">
        <header><b>Saved logins</b><span>Add new</span></header>
        {[["github.com", "umer", "#9ecbff"], ["netflix.com", "family", "#ff8f6b"], ["maju.edu.pk", "student", "#ffc94d"], ["render.com", "deploy", "#7fd6b0"]].map(
          ([site, user, color], i) => (
            <div className="row" key={site}>
              <i style={{ background: color }} /><b>{site}</b><span>{user}</span>
              <span>••••••••</span><em className={i === 1 ? "on" : ""}>{i === 1 ? "Copied" : "Copy"}</em>
            </div>
          ),
        )}
      </div>
      <div className="chip a">
        <svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0110 0v3" fill="none" stroke="#26130b" strokeWidth="2.6" /><rect x="4" y="11" width="16" height="11" rx="2.5" fill="#26130b" /></svg>
        Locked
      </div>
    </>
  ),
  todo: (
    <>
      <div className="ui todo">
        <h4>Today</h4>
        <div className="add">Add a task<em>Add</em></div>
        {[["Finish the React assignment", 1], ["Push code to GitHub", 1], ["Read about hooks", 0], ["Plan the next project", 0]].map(
          ([task, done]) => (
            <div className={done ? "task done" : "task"} key={task}>
              <svg viewBox="0 0 24 24">
                <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill={done ? "#ff4f2e" : "none"} stroke={done ? "#ff4f2e" : "#26130b"} strokeWidth="2" />
                {done ? <path d="M6.5 12.5l4 4l7.5 -8.5" fill="none" stroke="#fff" strokeWidth="3" /> : null}
              </svg>
              <span>{task}</span>
            </div>
          ),
        )}
      </div>
      <div className="chip a">2 of 4 done</div>
    </>
  ),
};

export default function ProjectPreview({ preview, name }: { preview: Preview; name: string }) {
  return (
    <div className="mock" role="img" aria-label={`Illustration of the ${name} interface`}>
      <div className="tilt">{PREVIEWS[preview]}</div>
    </div>
  );
}
