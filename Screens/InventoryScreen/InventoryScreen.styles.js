import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    groupButton: {
        padding: 10,
        backgroundColor: '#eee',
        borderRadius: 8,
        marginRight: 10,
        height: 40,
    },
    selectedGroup: {
        backgroundColor: '#4CAF50',
    },
    groupButtonText: {
        color: '#000',
        fontWeight: '500',
    },
    groupButtonTextSelected: {
        color: '#fff',
        fontWeight: '600',
    },
    groupListContainer: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        flexDirection: 'row',
    },
    itemContainer: {
        backgroundColor: '#f9f9f9',
        borderRadius: 10,
        padding: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 3,
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    itemName: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    delete: {
        fontSize: 18,
        color: '#ff5252',
    },
    addButton: {
        backgroundColor: '#4CAF50',
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
    },
    addButtonText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.4)',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
    },
    userSelect: {
        fontSize: 16,
        paddingVertical: 6,
        paddingHorizontal: 10,
    },
    modalLabel: {
        fontSize: 16,
        fontWeight: '600',
        marginVertical: 8,
    },
    modalButton: {
        backgroundColor: '#4CAF50',
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 12,
    },
    modalButtonText: {
        color: '#fff',
        fontWeight: '700',
    },
});

export default styles;
