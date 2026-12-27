import Image from "next/image";
import { contacts, heroPhoto, profile } from "@/data/profile";
import { CopyButton } from "./copy-button";
import { Postmark } from "./postmark";
import { SectionCursor } from "./section-cursor";
import { Wordmark } from "./wordmark";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="contact">
      <div className="postcard">
        <span className="wear" />

        <div className="postcard-stamps">
          <Postmark place="Bandung" className="postmark" />
          <div className="stamp">
            <div className="stamp-photo">
              <Image src={heroPhoto.src} alt="" fill sizes="20rem" className="stamp-image" />
            </div>
          </div>
        </div>

        <div className="postcard-note">
          <h2 id="contact-title" className="postcard-title">
            Say hi
            <SectionCursor label="color" tone="kecak" />
          </h2>
          <p className="mt-11 max-w-[25rem] font-medium md:mt-9 md:text-lead">{profile.invitation}</p>
          <a href={contacts.email.href} className="postcard-button">
            Write an email
          </a>
          <Wordmark name="agastya" className="postcard-signature" />
        </div>

        <ul aria-label="Contacts" className="postcard-address">
          {Object.values(contacts).map((contact) => (
            <li key={contact.label} className="address-line">
              <div className="min-w-0">
                <p className="address-label">{contact.label}</p>
                <a
                  href={contact.href}
                  {...(contact.href.startsWith("http") && { target: "_blank", rel: "noopener" })}
                  className="address-value"
                >
                  {contact.value}
                </a>
              </div>
              <CopyButton value={contact.value} name={contact.label} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
