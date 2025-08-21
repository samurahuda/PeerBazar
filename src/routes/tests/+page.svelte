<script lang="ts">
  import { supabase } from '$lib/supabaseClient';
  import { onMount } from 'svelte';

  let message = 'Checking Supabase connection...';

  onMount(async () => {
    const { data, error } = await supabase.from('listings').select('*').limit(1);
    if (error) {
      console.error('❌ Database connection failed:', error.message);
      message = '❌ Database not connected: ' + error.message;
    } else {
      console.log('✅ Database connected:', data);
      message = '✅ Database connected successfully!';
    }
  });
</script>

<h1>{message}</h1>
