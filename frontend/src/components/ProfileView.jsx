import React, { useState } from "react";
import CustomButton from "./CustomButton";
import UpdatePasswordLoggedIn from "./UpdatePasswordLoggedIn";

const formatDate = (dateString) => {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const Field = ({ label, value, mono = false, capitalize = false }) => (
  <div>
    <dt className="text-xs font-medium text-ink-muted mb-1">{label}</dt>
    <dd
      className={`text-sm text-ink ${mono ? "font-mono tabular-nums" : ""} ${
        capitalize ? "capitalize" : ""
      }`}
    >
      {value || "—"}
    </dd>
  </div>
);

const Section = ({ title, children }) => (
  <section className="bg-card border border-[rgba(31,27,22,0.08)] rounded-xl p-6">
    <h2 className="text-base font-medium text-ink pb-3 mb-5 border-b border-[rgba(31,27,22,0.08)]">
      {title}
    </h2>
    <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
      {children}
    </dl>
  </section>
);

const ProfileView = ({ profileData, subtitle, idLabel, idValue, extraFields = [] }) => {
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  if (!profileData) return null;

  const fullName = [
    profileData.firstName,
    profileData.middleName,
    profileData.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-6">
      <div className="bg-card border border-[rgba(31,27,22,0.08)] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <img
            src={`${process.env.REACT_APP_MEDIA_LINK || "/media"}/${profileData.profile}`}
            alt={fullName}
            className="w-20 h-20 rounded-xl object-cover border border-[rgba(31,27,22,0.1)] bg-raised shrink-0"
          />
          <div>
            <h1 className="text-2xl font-medium tracking-[-0.02em] text-ink">
              {fullName}
            </h1>
            <p className="text-sm text-cobalt font-medium mt-0.5">{subtitle}</p>
            <p className="text-xs font-mono text-ink-muted tabular-nums mt-1.5">
              {idLabel}: {idValue}
            </p>
          </div>
        </div>

        <CustomButton
          variant="secondary"
          onClick={() => setShowPasswordModal(true)}
        >
          Update password
        </CustomButton>
      </div>

      {showPasswordModal && (
        <UpdatePasswordLoggedIn onClose={() => setShowPasswordModal(false)} />
      )}

      <Section title="Personal details">
        <Field label="Email" value={profileData.email} />
        <Field label="Phone" value={profileData.phone} mono />
        <Field label="Gender" value={profileData.gender} capitalize />
        <Field label="Blood group" value={profileData.bloodGroup} />
        <Field label="Date of birth" value={formatDate(profileData.dob)} />
        {extraFields.map((f) => (
          <Field
            key={f.label}
            label={f.label}
            value={f.value}
            mono={f.mono}
            capitalize={f.capitalize}
          />
        ))}
      </Section>

      <Section title="Address">
        <Field label="Street" value={profileData.address} />
        <Field label="City" value={profileData.city} />
        <Field label="State" value={profileData.state} />
        <Field label="Pincode" value={profileData.pincode} mono />
        <Field label="Country" value={profileData.country} />
      </Section>

      {profileData.emergencyContact && (
        <Section title="Emergency contact">
          <Field label="Name" value={profileData.emergencyContact.name} />
          <Field
            label="Relationship"
            value={profileData.emergencyContact.relationship}
          />
          <Field
            label="Phone"
            value={profileData.emergencyContact.phone}
            mono
          />
        </Section>
      )}
    </div>
  );
};

export default ProfileView;
