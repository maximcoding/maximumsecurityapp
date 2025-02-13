import React, { FC, useState } from "react";
import { Text, TouchableOpacity, View, FlatList, Modal } from "react-native";
import {palette} from "../../theme";

interface PickerProps {
    selectedValue: string;
    onValueChange: (value: string) => void;
    items: { label: string; value: string }[];
    placeholder?: string;
    disabled?: boolean;
}

const Picker: FC<PickerProps> = ({ selectedValue, onValueChange, items, placeholder = "Select", disabled = false }) => {
    const [visible, setVisible] = useState(false);

    const handlePress = () => {
        if (!disabled) setVisible(true);
    };

    const handleSelect = (value: string) => {
        onValueChange(value);
        setVisible(false);
    };

    return (
        <View>
            <TouchableOpacity onPress={handlePress} style={[styles.button, disabled && styles.disabledButton]} disabled={disabled}>
                <Text style={styles.selectedText}>{items[selectedValue]?.label || placeholder}</Text>
            </TouchableOpacity>
            <Modal
                visible={visible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setVisible(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <FlatList
                            data={items}
                            keyExtractor={(item) => item.value}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={item.value === selectedValue ? styles.selectedItem : styles.listItem}
                                    onPress={() => handleSelect(item.value)}
                                >
                                    <Text style={styles.listItemText}>{item.label}</Text>
                                </TouchableOpacity>
                            )}
                        />
                        <TouchableOpacity onPress={() => setVisible(false)} style={styles.closeButton}>
                            <Text style={styles.closeButtonText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default Picker;

const styles = {
    button: {
        color: palette.white,
        borderRadius: 5,
        alignItems: "center",
    },
    disabledButton: {
        backgroundColor: palette.gray4,
    },
    selectedText: {
        fontSize: 16,
        color: palette.white,
    },
    modalContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    modalContent: {
        backgroundColor: palette.black,
        borderRadius: 10,
        padding: 20,
        width: "80%",
    },
    listItem: {
        padding: 15,
    },
    selectedItem: {
        padding: 15,
        backgroundColor: palette.green,
    },
    listItemText: {
        fontSize: 16,
        color: "#000",
    },
    closeButton: {
        marginTop: 10,
        alignItems: "center",
    },
    closeButtonText: {
        fontSize: 16,
        color: palette.white
    },
};
