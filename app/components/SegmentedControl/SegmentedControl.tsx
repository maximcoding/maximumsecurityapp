import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

const SegmentedControl = ({segments, onChange}) => {
    const [selectedSegment, setSelectedSegment] = useState(segments[0].key);

    const handlePress = (key) => {
        setSelectedSegment(key);
        if (onChange) {
            onChange(key);
        }
    };

    return (
        <View style={styles.container}>
            {segments.map((segment) => (
                <TouchableOpacity
                    key={segment.key}
                    style={[
                        styles.segment,
                        selectedSegment === segment.key && styles.selectedSegment
                    ]}
                    onPress={() => handlePress(segment.key)}
                    activeOpacity={0.7}
                >
                    <Text style={[
                        styles.segmentText,
                        selectedSegment === segment.key && styles.selectedText
                    ]}>
                        {segment.title}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'center',
        backgroundColor: '#444', // Adjust to match the screenshot background
        borderRadius: 5,
        padding: 2,
    },
    segment: {
        flexGrow: 1,
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: '#888', // Non-selected segment background
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
        marginHorizontal: 2,
    },
    selectedSegment: {
        backgroundColor: '#FFF', // Selected segment background
    },
    segmentText: {
        color: '#FFF', // Non-selected segment text color
        fontSize: 14,
    },
    selectedText: {
        color: '#000', // Selected segment text color
    }
});

// Usage:
const MyComponent = () => {
    const segments = [
        {key: 'all_activity', title: 'All activity'},
        {key: 'motion', title: 'Motion'},
        {key: 'alarm', title: 'Alarm'},
        // Add more segments if needed
    ];

    const handleSegmentChange = (key) => {
        console.log('Selected Segment:', key);
        // Handle segment change
    };

    return (
        <SegmentedControl
            segments={segments}
            onChange={handleSegmentChange}
        />
    );
};

export default MyComponent;
