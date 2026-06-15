import { router, usePathname, type Href } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type FooterItem = {
  href: Href;
  label: string;
  route: string;
};

const footerItems: FooterItem[] = [
  {
    href: "/dashboard" as Href,
    label: "Dashboard",
    route: "/dashboard",
  },
  {
    href: "/profile" as Href,
    label: "Profile",
    route: "/profile",
  },
];

export function AppFooter() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  const handleNavigate = (href: Href, isActive: boolean) => {
    if (!isActive) {
      router.replace(href);
    }
  };

  return (
    <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <View style={styles.nav}>
        {footerItems.map((item) => {
          const isActive = pathname === item.route;

          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              key={item.route}
              onPress={() => handleNavigate(item.href, isActive)}
              style={[styles.navButton, isActive && styles.navButtonActive]}
            >
              <Text
                style={[styles.navButtonText, isActive && styles.navButtonTextActive]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#d8e3dd",
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: "#ffffff",
  },
  nav: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    flexDirection: "row",
    gap: 10,
  },
  navButton: {
    minHeight: 46,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d8e3dd",
    backgroundColor: "#fbfcfa",
  },
  navButtonActive: {
    borderColor: "#0f6b57",
    backgroundColor: "#0f6b57",
  },
  navButtonText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#566763",
  },
  navButtonTextActive: {
    color: "#ffffff",
  },
});
