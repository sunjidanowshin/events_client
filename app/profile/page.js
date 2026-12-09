import PrivateRoute from "@/components/PrivateRoute";
import Profile from "@/components/profile/Profile";
import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "Profile",
};

export default function ProfilePage() {
  return (
    <PrivateRoute path="/profile">
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Your account"
          title="Profile"
          text="See your account details and update the name and photo shown across CommunityCare."
          level={1}
        />

        <div className="mt-10">
          <Profile />
        </div>
      </section>
    </PrivateRoute>
  );
}
