import React, { useRef, useState } from "react";
import { View, ViewStyle, Dimensions } from "react-native";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import { ChevronIcon, ChevronIconDir } from "./Header/ChevronIcon";

const RightChevron = ({ onPress }) => (
    <TouchableOpacity style={$chevronButton} onPress={onPress}>
        <ChevronIcon direction={ChevronIconDir.right} />
    </TouchableOpacity>
);

const LeftChevron = ({ onPress }) => (
    <TouchableOpacity style={$chevronButton} onPress={onPress}>
        <ChevronIcon direction={ChevronIconDir.left} />
    </TouchableOpacity>
);

const $chevronButton: ViewStyle = {
    height: 100,
    alignSelf: "center",
    flexDirection: "column",
    justifyContent: "center",
};

export interface HorizontalScrollViewProps {
    data: any[];
    renderItem: (obj: any) => any;
}

export const HorizontalScrollView = ({ data, renderItem }: HorizontalScrollViewProps) => {
    const scrollViewRef = useRef<ScrollView>(null);
    const [currentX, setCurrentX] = useState(0); // Tracks the current scroll position
    const screenWidth = Dimensions.get("window").width; // Full width of each page
    const ITEMS_PER_PAGE = 9; // 2 columns x 3 items each

    const groupDataIntoPages = (data: any[], itemsPerPage: number) => {
        const pages = [];
        for (let i = 0; i < data.length; i += itemsPerPage) {
            const chunk = data.slice(i, i + itemsPerPage);
            while (chunk.length < itemsPerPage) {
                chunk.push(null); // Add placeholders for missing items
            }
            pages.push(chunk);
        }
        return pages;
    };

    const paginatedData = groupDataIntoPages(data, ITEMS_PER_PAGE);

    const handleScroll = (event: any) => {
        setCurrentX(event.nativeEvent.contentOffset.x);
    };

    const scrollLeft = () => {
        const newX = Math.max(0, currentX - screenWidth);
        scrollViewRef.current?.scrollTo({ x: newX, animated: true });
    };

    const scrollRight = () => {
        const newX = Math.min(currentX + screenWidth, (paginatedData.length - 1) * screenWidth);
        scrollViewRef.current?.scrollTo({ x: newX, animated: true });
    };

    return (
        <View style={styles.container}>
            <LeftChevron onPress={scrollLeft} />
            <ScrollView
                horizontal
                ref={scrollViewRef}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                contentContainerStyle={styles.scrollView}
                showsHorizontalScrollIndicator={false}
                pagingEnabled>
                {paginatedData && paginatedData.map((page, pageIndex) => (
                    <View key={pageIndex} style={styles.pageContainer}>
                        {page.map((item, index) => (
                            <View key={index} style={styles.itemContainer}>
                                {item ? renderItem({ item }) : null}
                            </View>
                        ))}
                    </View>
                ))}
            </ScrollView>
            <RightChevron onPress={scrollRight} />
        </View>
    );
};

const styles = {
    container: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    } as ViewStyle,
    scrollView: {
        flexDirection: "row",
        alignItems: "flex-start",
    } as ViewStyle,
    pageContainer: {
        width: Dimensions.get("window").width, // Each page takes full screen width
        flexDirection: "row",
        flexWrap: "wrap", // Wrap items into 2 columns
        justifyContent: "space-around",
        alignItems: "flex-start",
    } as ViewStyle,
    itemContainer: {
        // width: "35%", // Each item takes 45% of the page width
        // aspectRatio: 1, // Square items
        justifyContent: "center",
        alignItems: "center",
    } as ViewStyle,
};
