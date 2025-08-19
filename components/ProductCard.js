import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ProductCard({ product }) {
	return (
		<View style={styles.card}>
			<Text style={styles.name}>{product.product_name}</Text>
			<Text style={styles.brand}>{product.brand}</Text>
			<Text style={styles.category}>{product.category}</Text>
			<Text style={styles.price}>₹{product.price}</Text>
			<Text style={styles.desc}>{product.description}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		padding: 16,
		borderRadius: 18,
		backgroundColor: "rgba(20, 20, 20, 0.85)", // translucent dark for glass look
		borderWidth: 1,
		borderColor: "#00e5ff",
		marginBottom: 14,
		elevation: 5,
		shadowColor: "#00e5ff",
		shadowOpacity: 0.5,
		shadowOffset: { width: 0, height: 2 },
		shadowRadius: 10,
		// For web:
		boxShadow: "0px 0px 15px rgba(0, 229, 255, 0.7)",
	},
	name: {
		color: "#fff",
		fontSize: 20,
		fontWeight: "800",
		marginBottom: 6,
	},
	brand: {
		color: "#00e5ff",
		fontSize: 14,
		marginBottom: 2,
	},
	category: {
		color: "#80d8ff",
		fontSize: 12,
		marginBottom: 4,
		fontStyle: "italic",
	},
	price: {
		color: "#ffeb3b",
		fontSize: 18,
		fontWeight: "700",
		marginVertical: 6,
	},
	desc: {
		color: "#f5f5f5",
		fontSize: 14,
		lineHeight: 20,
	},
});
