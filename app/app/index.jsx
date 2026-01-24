import {
  Text,
  View,
  Image,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PostCard } from "./post-components";
import Ionicons from "@expo/vector-icons/Ionicons";

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("../assets/images/my-profile-pic.png")}
          style={styles.profilePic}
        />
        <View style={styles.searchContainer}>
          <Ionicons
            name="search"
            size={18}
            color="#666"
            style={styles.searchIcon}
          />
          <TextInput placeholder="Search" style={styles.searchInput} />
        </View>
        <Ionicons name="chatbubbles-outline" size={25} color="#585C60" />
      </View>

      {/* Posts Feed */}
      <ScrollView>
        <PostCard
          name="Thomas Blake"
          title="FrontEnd Web Developer — PearlsTech"
          time="1d"
          content="Tailwind CSS used to frustrate me, now I can't write code without it. I am curious, are you team Tailwind CSS or team vanilla CSS? Or do you just go with the flow?"
          profileImage={require("../assets/images/confident-african-businesswoman.jpg")}
          image={require('../assets/images/tailwind2.jpg')}
        />

        <PostCard
          name="Michael Adefolarin"
          title="UI/UX Designer"
          time="17h"
          content="Quote of the Week: 
“Past You and Future You are almost like two different people. If you design your tools and your systems well, Future You will constantly be thanking Past You.” — Homebrew Lead Maintainer Mike McQuaid on this week's freeCodeCamp podcast"
          profileImage={require('../assets/images/casual-young-african-man.jpg')}
        />

        <PostCard
          name="Sarah Johnson"
          title="FrontEnd Web Developer"
          time="2h"
          content="As frontend developers, our responsibility doesn't end at consuming APIs and rendering UI. We are part of the system whether we like it or not.

If data flows through your interface, you should understand how it behaves.
If an API response looks inconsistent, you should question it.
If something feels fragile, unsafe, or incomplete, you should raise it.

You don't need to write backend code to recognize backend risk.

When frontend engineers default to “the backend will handle it,” gaps appear. And those gaps don't stay small they compound into failures.

Strong systems aren't built when responsibility is avoided.
They're built when responsibility is shared.

So I'll ask the uncomfortable question,

At what point does “the backend will handle it” stop being role separation and start becoming professional negligence?"
          profileImage={require('../assets/images/androgynous-avatar.jpg')}
        />

        <PostCard
          name="Michael Chen"
          title="Product Manager"
          time="23h"
          content="The real role of a product manager is not to adopt AI simply because it is advanced technology, but to make deliberate decisions regarding its placement within the product structure and market strategy."
          profileImage={require('../assets/images/medium-shot.jpg')}
          image={require('../assets/images/product-manager.jpg')}
        />

        <PostCard
          name="Godwin Udoh"
          title="UX Designer"
          time="2d"
          content="Good UX often feels obvious — but it's never accidental.

Behind every “easy” experience are thoughtful decisions, careful trade-offs, and a deep understanding of user needs. What feels simple on the surface is usually the result of deliberate structure, prioritization, and restraint.

That's the craft of UX: making complexity invisible and clarity feel natural."
          image={require('../assets/images/UX.jpg')}
          profileImage={require('../assets/images/godwin-udoh.jpg')}
        />

        <PostCard
          name="Ryan Pantaleo"
          title="Marketing Director"
          time="8h"
          content="One of the most misunderstood roles in business is the Marketing Director.
It is not a task based role.
It is a strategy role.

Marketing leaders bring market research, audience behavior, data, brand positioning, channel knowledge, and execution experience into one cohesive vision.

When organizations hire marketing leadership but treat the role as “execute my idea,” they are leaving value on the table.

The strongest results happen when leadership
shares goals
invites perspective
and allows expertise to shape direction.

That is not a loss of control.
That is how brands grow with intention."
          image={require('../assets/images/marketing-director.jpg')}
          profileImage={require('../assets/images/director.jpg')}
        />

        <PostCard
          name="Jessica Lee"
          title="Data Scientist"
          time="50m"
          content="Data Scientist III (Clinical Analytics)

We're hiring a Data Scientist III to support advanced analytics across the clinical development lifecycle for a global life sciences organization.

This fully remote role sits within a high-impact Data Science & Analytics team partnering closely with Clinical, Biostatistics, Data Management, and Medical Writing teams. 

You'll act as an analytics consultant on active clinical trials—driving data-driven insights through R/Python analytics, visualizations (Spotfire/R Shiny/Tableau), and advanced statistical or ML techniques.
If you enjoy blending science, analytics, and innovation to improve how clinical trials are executed—this one's for you."
          profileImage={require('../assets/images/dark-skinned-girl.jpg')}
        />

        <PostCard
          name="Martin Ringlein"
          title="Startup Founder"
          time="5d"
          content="A startup founder has one singular job — to change the slope of the curve. Building a startup is hard but exciting. Every day brings new challenges and new lessons to learn. Keep pushing forward!"
          profileImage={require('../assets/images/martin.jpg')}
          image={require('../assets/images/startup.jpg')}
        />

        <PostCard
          name="Sweta Dutta"
          title="Human Resources Director"
          time="16h"
          content="We're Hiring: Senior HR Manager 
At adidas Türkiye, we believe people make the difference.

We're excited to open a Senior HR Manager role for a leader who is passionate about shaping culture, partnering with the business, and driving real impact.

This role is a true strategic HR partnership opportunity — working closely with leaders to support growth, enable teams, and strengthen our organization for the future.

🔑 What we're looking for:
A strong HR leader with a business mindset
Someone who thrives in dynamic, fast-moving environments
A passion for people, culture, and meaningful impact"
          profileImage={require('../assets/images/sweta-dutta.jpg')}
        />

        <PostCard
          name="Pelumi Adetoye"
          title="Developer"
          time="18h"
          content="One of the fastest ways I've learned as a developer is by working on a codebase alongside Senior Engineers.

You quickly pick up better patterns, cleaner structure, and approaches you wouldn't think of on your own.

It exposes you to real-world decisions, trade-offs, and best practices that accelerate your growth far beyond tutorials.
"
          profileImage={require('../assets/images/pelumi.jpg')}
          image={require('../assets/images/development.jpg')}
        />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <Ionicons name="home" size={24} color="#000" />
          <Text style={styles.navTextActive}>Home</Text>
        </View>
        <View style={styles.navItem}>
          <Ionicons name="people-outline" size={24} color="#666" />
          <Text style={styles.navText}>My Network</Text>
        </View>
        <View style={styles.navItem}>
          <Ionicons name="add-circle-outline" size={24} color="#666" />
          <Text style={styles.navText}>Post</Text>
        </View>
        <View style={styles.navItem}>
          <Ionicons name="notifications-outline" size={24} color="#666" />
          <Text style={styles.navText}>Notification</Text>
        </View>
        <View style={styles.navItem}>
          <Ionicons name="briefcase-outline" size={24} color="#666" />
          <Text style={styles.navText}>Jobs</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f2ef",
  },
  header: {
    backgroundColor: "white",
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  profilePic: {
    width: 38,
    height: 38,
    borderRadius: 18.5,
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DCE6F1",
    borderRadius: 5,
    marginLeft: 10,
    marginRight: 10,
    paddingHorizontal: 10,
    height: 36,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#000",
  },
  bottomNav: {
    backgroundColor: "white",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  navItem: {
    alignItems: "center",
  },
  navText: {
    fontSize: 11,
    color: "#666",
    marginTop: 2,
  },
  navTextActive: {
    fontSize: 11,
    color: "#000",
    marginTop: 2,
    fontWeight: "500",
  },
});

export default App;
