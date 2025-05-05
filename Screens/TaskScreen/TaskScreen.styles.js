// TaskScreen.styles.js
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 16,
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
    taskItem: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
        backgroundColor: '#fafafa',
    },
    taskHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    taskName: {
        fontSize: 16,
        fontWeight: '600',
    },
    delete: {
        fontSize: 18,
        color: '#ff4d4d',
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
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
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
        marginBottom: 12,
    },
    modalLabel: {
        fontWeight: '600',
        marginBottom: 8,
    },
    userSelect: {
        paddingVertical: 6,
        fontSize: 16,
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
