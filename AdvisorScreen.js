import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
	ScrollView,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from "react-native";
import { PRODUCT_CATALOG } from "./catalog";
import ProductCard from "./components/ProductCard";

// function findMatchingProducts(query) {
//   if (!query.trim()) return [];

//   const words = query.toLowerCase().split(/\s+/);

//   return PRODUCT_CATALOG.filter(item => {
//     const text = `${item.product_name} ${item.description} ${item.category}`.toLowerCase();
//     return words.some(word => text.includes(word));
//   }).slice(0, 3);
// }
function scoreMatch(query, item) {
	const text =
		`${item.product_name} ${item.description} ${item.category}`.toLowerCase();
	let score = 0;
	query
		.toLowerCase()
		.split(/\s+/)
		.forEach((word) => {
			if (text.includes(word)) score += 1;
		});
	return score;
}

function findMatchingProducts(query) {
	if (!query.trim())
		return { products: PRODUCT_CATALOG.slice(0, 3), found: false };

	const scored = PRODUCT_CATALOG.map((item) => ({
		item,
		score: scoreMatch(query, item),
	}));

	// Keep only items with score > 0
	let filtered = scored.filter((s) => s.score > 0);

	if (filtered.length === 0) {
		// No matches → fallback popular products
		return { products: PRODUCT_CATALOG.slice(0, 3), found: false };
	}

	// Sort by score
	filtered.sort((a, b) => b.score - a.score);

	return { products: filtered.map((s) => s.item), found: true };
}

export default function AdvisorScreen() {
	const [query, setQuery] = useState("");
	const [recommendations, setRecommendations] = useState([]);

	const handleSearch = async () => {
		try {
			// 1. Local matches
			const { products, found } = findMatchingProducts(query);

			if (products.length === 0) {
				setRecommendations([]);
				return;
			}

			// Pre-fill with local matches (fallback)
			let merged = products.map((p) => ({
				product: p,
				reason: found
					? "Matched your query based on description."
					: "Popular product suggestion.",
			}));

			// 2. Prompt with only matched products
			if (found) {
				// only ask Gemini if we actually found matches
				const prompt = `
        The user asked: "${query}".
        Here are the top matches from the product catalog:
        ${JSON.stringify(products)}

        For each product, write a short reason why it is a good match.
        Return only JSON in this format:
        [
          { "product_name": "...", "reason": "..." }
        ]
        Do not add explanations outside the JSON.
      `;

				const response = await fetch(
					"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=AIzaSyCs4DbM8I1UOKSvUnDv7_flKsJKWPeRsp8",
					{
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({
							contents: [{ parts: [{ text: prompt }] }],
						}),
					}
				);

				const data = await response.json();
				console.log(
					"RAW Gemini response:",
					JSON.stringify(data, null, 2)
				);

				let aiText =
					data.candidates?.[0]?.content?.parts?.[0]?.text || "";

				// Extract JSON from inside text
				const jsonMatch = aiText.match(/\[.*\]/s);
				if (jsonMatch) aiText = jsonMatch[0];

				let reasons = [];
				try {
					reasons = JSON.parse(aiText);
				} catch (e) {
					console.log(
						"JSON parse failed, falling back. Raw:",
						aiText
					);
				}

				// Merge AI reasons with local matches
				merged = products.map((p) => {
					const foundReason = reasons.find(
						(r) => r.product_name === p.product_name
					);
					return {
						product: p,
						reason: foundReason
							? foundReason.reason
							: "Matched your query based on description.",
					};
				});
			}

			setRecommendations(merged);
		} catch (error) {
			console.error("Error calling Gemini:", error);
		}
	};

	return (
		<LinearGradient
			colors={["#0d0d0d", "#1a1a2e", "#16213e"]} // dark → deep purple/blue
			start={{ x: 0, y: 0 }}
			end={{ x: 1, y: 1 }}
			style={styles.bg}
		>
			<View style={styles.overlay}>
				<Text style={styles.title}>AI PRODUCT ADVISOR</Text>
				<Text style={styles.subtitle}>
					Whisper your wish—gadgets, wellness, whatever—and we’ll
					deliver.
				</Text>

				<View style={styles.searchCard}>
					<TextInput
						style={styles.input}
						placeholder="e.g. 'door lock', 'neck pain relief'"
						placeholderTextColor="#888"
						value={query}
						onChangeText={setQuery}
					/>
					<TouchableOpacity
						style={styles.searchBtn}
						onPress={handleSearch}
					>
						<Text style={styles.searchText}>Go</Text>
					</TouchableOpacity>
				</View>

				<ScrollView style={styles.results}>
					{recommendations.length > 0 ? (
						recommendations.map((item, idx) => (
							<View key={idx}>
								<ProductCard product={item.product} />{" "}
								{/* ✅ FIX HERE */}
								{item.reason && (
									<Text style={styles.reason}>
										Reason: {item.reason}
									</Text>
								)}
							</View>
						))
					) : (
						<Text style={styles.placeholder}>
							No recommendations yet.
						</Text>
					)}
				</ScrollView>
			</View>
		</LinearGradient>
	);
}

const styles = StyleSheet.create({
	bg: {
		flex: 1,
	},
	overlay: {
		flex: 1,
		padding: 20,
		backgroundColor: "rgba(0,0,0,0.4)", // semi-transparent overlay for depth
	},
	title: {
		fontSize: 34,
		fontWeight: "900",
		color: "#fff",
		textAlign: "center",
		marginBottom: 6,
		letterSpacing: 1.5,
	},
	subtitle: {
		fontSize: 16,
		color: "#ccc",
		textAlign: "center",
		marginBottom: 25,
		fontStyle: "italic",
		lineHeight: 22,
	},
	searchCard: {
		flexDirection: "row",
		alignSelf: "center",
		backgroundColor: "#111",
		borderRadius: 16,
		paddingHorizontal: 10,
		paddingVertical: 5,
		alignItems: "center",
		marginBottom: 20,
		width: "90%",
		maxWidth: 400,
		borderWidth: 1,
		borderColor: "#4fc3f7",
		shadowColor: "#4fc3f7",
		shadowOpacity: 0.4,
		shadowOffset: { width: 0, height: 0 },
		shadowRadius: 8,
	},
	input: {
		flex: 1,
		color: "#fff",
		paddingVertical: 8,
		paddingHorizontal: 10,
		fontSize: 14,
	},
	searchBtn: {
		backgroundColor: "#4fc3f7",
		paddingVertical: 10,
		paddingHorizontal: 18,
		borderRadius: 12,
	},
	searchText: {
		color: "#0d0d0d",
		fontWeight: "bold",
		fontSize: 14,
	},
	results: { marginTop: 10 },
	reason: {
		color: "#4fc3f7", // bright cyan for contrast
		fontSize: 13,
		marginTop: 4,
		marginBottom: 12,
		fontStyle: "italic",
		textAlign: "left",
		opacity: 0.85,
	},
});
