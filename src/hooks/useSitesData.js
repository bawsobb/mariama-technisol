import { useState, useEffect, useCallback } from 'react';
import { fetchSitesData, checkDataUpdate } from '@/lib/sharepoint-service';
import { useToast } from '@/components/ui/use-toast';

/**
 * Hook personnalisé pour gérer les données des sites géotechniques
 * - Récupère les données depuis SharePoint (avec fallback local)
 * - Met à jour automatiquement les données (polling)
 * - Gère les erreurs et les états de chargement
 */
export function useSitesData(options = {}) {
  const {
    autoRefresh = true, // Mise à jour automatique activée par défaut
    refreshInterval = 5 * 60 * 1000, // 5 minutes par défaut
    onDataUpdate,
  } = options;

  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [dataSource, setDataSource] = useState('unknown');
  const { toast } = useToast();

  // Fonction pour charger les données
  const loadData = useCallback(async (showToast = false) => {
    try {
      setLoading(true);
      setError(null);

      const result = await fetchSitesData();

      if (result.success && result.data) {
        setSites(result.data);
        setLastUpdate(result.lastUpdate || new Date().toISOString());
        setDataSource(result.source || 'unknown');

        // Afficher un toast si demandé et si c'est une mise à jour
        if (showToast && result.source !== 'local-fallback') {
          toast({
            title: 'Données mises à jour',
            description: `${result.data.length} sites chargés depuis ${result.source}`,
          });
        }

        // Afficher un avertissement si on utilise les données locales (seulement en mode développement ou si demandé)
        if (result.warning) {
          console.info(result.warning);
          // Ne pas afficher de toast pour les données locales - c'est normal si SharePoint n'est pas accessible
          // L'utilisateur peut toujours utiliser l'application avec les données locales
        }

        // Callback personnalisé
        if (onDataUpdate) {
          onDataUpdate(result.data, result);
        }
      } else {
        throw new Error(result.error || 'Erreur inconnue lors du chargement des données');
      }
    } catch (err) {
      console.error('Erreur lors du chargement des données:', err);
      setError(err.message);
      
      // Pas de fallback local - afficher l'erreur
      setError(err.message);
      toast({
        title: 'Erreur de connexion',
        description: err.message || 'Impossible de charger les données depuis SharePoint',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [toast, onDataUpdate]);

  // Chargement initial
  useEffect(() => {
    loadData(false);
  }, [loadData]);

  // Mise à jour automatique (polling)
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(async () => {
      try {
        // Vérifier si les données ont été mises à jour
        const updateCheck = await checkDataUpdate(lastUpdate);
        
        if (updateCheck.hasUpdate) {
          console.log('Mise à jour détectée, rechargement des données...');
          await loadData(true);
        }
      } catch (err) {
        console.error('Erreur lors de la vérification des mises à jour:', err);
      }
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, lastUpdate, loadData]);

  // Fonction manuelle de rafraîchissement
  const refresh = useCallback(() => {
    return loadData(true);
  }, [loadData]);

  return {
    sites,
    loading,
    error,
    lastUpdate,
    dataSource,
    refresh,
  };
}

