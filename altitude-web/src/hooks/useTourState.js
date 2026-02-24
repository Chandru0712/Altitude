import { useState, useCallback } from 'react';

export const useTourState = () => {
    const [currentNode, setCurrentNode] = useState('Home_obj');
    const [isTransitioning, setIsTransitioning] = useState(false);

    const navigateToNode = useCallback((nodeId) => {
        setCurrentNode(nodeId);
    }, []);

    const startTransition = useCallback(() => {
        setIsTransitioning(true);
    }, []);

    const endTransition = useCallback(() => {
        setIsTransitioning(false);
    }, []);

    return {
        currentNode,
        isTransitioning,
        navigateToNode,
        startTransition,
        endTransition,
    };
};
