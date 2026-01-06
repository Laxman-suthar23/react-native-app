import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        backgroundColor: "#f7f7f7",
        flex: 1
    },
    pageView: {
        backgroundColor: "#f7f7f7",
        flex: 1,
    },
    headerSection: {
        paddingHorizontal: 16,
        paddingTop: 20,
        paddingBottom: 16,
        backgroundColor: '#ffffff',
    },
    welcomeText: {
        fontSize: 16,
        color: '#666666',
        fontWeight: '500',
        marginBottom: 4,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '700',
        color: '#1a1a1a',
        lineHeight: 38,
    },
    searchSection: {
        paddingHorizontal: 16,
        paddingVertical: 5,
        backgroundColor: '#ffffff',
    },
    categoriesSection: {
        backgroundColor: '#ffffff',
        paddingTop: 16,
        paddingBottom: 8,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1a1a1a',
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    categoriesList: {
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    eventsSection: {
        backgroundColor: '#f7f7f7',
        paddingTop: 16,
        paddingBottom: 20, // Added padding at bottom
    },
    eventsSectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    eventCount: {
        fontSize: 14,
        color: '#666666',
        fontWeight: '600',
        backgroundColor: '#e8f5e9',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    eventsList: {
        paddingHorizontal: 16,
        paddingBottom: 20,
    },
    emptyState: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingVertical: 60,
    },
    emptyIcon: {
        fontSize: 80,
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1a1a1a',
        marginBottom: 8,
        textAlign: 'center',
    },
    emptySubtitle: {
        fontSize: 16,
        color: '#666666',
        textAlign: 'center',
        lineHeight: 24,
    },
});