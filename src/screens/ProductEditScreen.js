import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { theme } from "../theme/theme";
import { MaterialIcons } from "@expo/vector-icons";

export default function ProductEditScreen({ route, navigation }) {
  const { product, mode } = route.params || {};
  const isEdit = mode === "edit";

  const [name, setName] = useState(product?.name || "");
  const [price, setPrice] = useState(product?.price?.toString() || "");
  const [image, setImage] = useState(product?.image || null);
  const [uploading, setUploading] = useState(false);
  const [nameFocused, setNameFocused] = useState(false);
  const [priceFocused, setPriceFocused] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !price.trim()) return;
    setUploading(true);
    // TODO: Upload image to backend/Cloudinary and get URL
    // Then save product with image URL
    setTimeout(() => {
      setUploading(false);
      navigation.goBack();
    }, 1200);
  };

  const canSave = name.trim().length > 0 && price.trim().length > 0 && !uploading;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
    >
      <StatusBar barStyle="light-content" />

      {/* Nav bar */}
      <View style={styles.navBar}>
        <TouchableOpacity
          style={styles.backBtn}
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="chevron-left" size={22} color={theme.colors.primary} />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <Text style={styles.navTitle}>
          {isEdit ? "Edit product" : "Add product"}
        </Text>

        <View style={styles.modeBadge}>
          <Text style={styles.modeBadgeText}>{isEdit ? "Edit" : "New"}</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Image picker */}
        <TouchableOpacity
          style={styles.imagePicker}
          onPress={pickImage}
          activeOpacity={0.8}
        >
          {image ? (
            <>
              <Image source={{ uri: image }} style={styles.image} />
              <View style={styles.imageEditOverlay}>
                <MaterialIcons name="edit" size={18} color="#fff" />
              </View>
            </>
          ) : (
            <>
              <View style={styles.imageIconWrap}>
                <MaterialIcons name="add-a-photo" size={22} color={theme.colors.primary} />
              </View>
              <Text style={styles.imageLabel}>Tap to upload</Text>
              <Text style={styles.imageHint}>Square · JPG or PNG</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Section label */}
        <Text style={styles.sectionLabel}>Product details</Text>

        {/* Name input */}
        <View style={[styles.inputRow, nameFocused && styles.inputRowFocused]}>
          <MaterialIcons
            name="drive-file-rename-outline"
            size={18}
            color={nameFocused ? theme.colors.primary : theme.colors.muted}
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="Product name"
            placeholderTextColor={theme.colors.muted}
            value={name}
            onChangeText={setName}
            onFocus={() => setNameFocused(true)}
            onBlur={() => setNameFocused(false)}
            returnKeyType="next"
            selectionColor={theme.colors.primary}
          />
        </View>

        {/* Price input */}
        <View style={[styles.inputRow, priceFocused && styles.inputRowFocused]}>
          <MaterialIcons
            name="attach-money"
            size={18}
            color={priceFocused ? theme.colors.primary : theme.colors.muted}
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="Price"
            placeholderTextColor={theme.colors.muted}
            value={price}
            onChangeText={(val) => setPrice(val.replace(/[^0-9.]/g, ""))}
            onFocus={() => setPriceFocused(true)}
            onBlur={() => setPriceFocused(false)}
            keyboardType="numeric"
            inputMode="numeric"
            returnKeyType="done"
            selectionColor={theme.colors.primary}
          />
          <Text style={styles.currencySuffix}>R</Text>
        </View>
        <Text style={styles.hint}>Enter price in South African Rands</Text>

        <View style={styles.divider} />

        {/* Save button */}
        <TouchableOpacity
          style={[styles.saveBtn, !canSave && styles.saveBtnDisabled]}
          onPress={handleSave}
          disabled={!canSave}
          activeOpacity={0.85}
        >
          {uploading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <MaterialIcons name="save" size={18} color="#fff" />
              <Text style={styles.saveBtnText}>
                {isEdit ? "Update product" : "Save product"}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  // ─── Nav bar ──────────────────────────────────────────
  navBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "ios" ? 56 : 16,
    paddingBottom: 12,
    backgroundColor: theme.colors.background,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.border ?? "rgba(255,255,255,0.06)",
  },

  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },

  backText: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: "500",
  },

  navTitle: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: "600",
  },

  modeBadge: {
    backgroundColor: "rgba(59,130,246,0.14)",
    borderWidth: 0.5,
    borderColor: "rgba(59,130,246,0.28)",
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 10,
  },

  modeBadgeText: {
    color: theme.colors.primary,
    fontSize: 11,
    fontWeight: "600",
  },

  // ─── Scroll content ───────────────────────────────────
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 48,
  },

  // ─── Image picker ─────────────────────────────────────
  imagePicker: {
    width: 120,
    height: 120,
    borderRadius: 20,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
    overflow: "hidden",
    backgroundColor: theme.colors.softCard,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "rgba(59,130,246,0.3)",
    gap: 6,
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  imageEditOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 36,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },

  imageIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(59,130,246,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },

  imageLabel: {
    color: theme.colors.text,
    fontSize: 12,
    fontWeight: "500",
  },

  imageHint: {
    color: theme.colors.muted,
    fontSize: 10,
  },

  // ─── Section label ────────────────────────────────────
  sectionLabel: {
    color: theme.colors.muted,
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 10,
  },

  // ─── Inputs ───────────────────────────────────────────
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.softCard,
    borderRadius: 14,
    paddingHorizontal: 14,
    minHeight: 52,
    marginBottom: 12,
    borderWidth: 0.5,
    borderColor: "transparent",
  },

  inputRowFocused: {
    borderColor: "rgba(59,130,246,0.45)",
  },

  inputIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "500",
    backgroundColor: "transparent",
    padding: 0,
  },

  currencySuffix: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 6,
  },

  hint: {
    color: theme.colors.muted,
    fontSize: 11,
    marginTop: -4,
    marginBottom: 4,
    marginLeft: 4,
  },

  divider: {
    height: 0.5,
    backgroundColor: theme.colors.border ?? "rgba(255,255,255,0.06)",
    marginVertical: 20,
  },

  // ─── Save button ──────────────────────────────────────
  saveBtn: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  saveBtnDisabled: {
    opacity: 0.45,
  },

  saveBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.3,
  },
});