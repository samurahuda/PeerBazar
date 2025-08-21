<script lang="ts">
    export let type: "button" | "submit" | "reset" = "button";
    export let variant: "primary" | "secondary" | "outline" = "primary";
    export let size: "sm" | "md" | "lg" = "md";
    export let disabled: boolean = false;

    let baseClasses = "px-4 py-2 rounded font-semibold transition-colors duration-200";
    let variantClasses = {
        primary: "bg-pink-500 text-white hover:bg-pink-600",
        secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
        outline: "border border-pink-500 text-pink-500 hover:bg-pink-50"
    };
    let sizeClasses = {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg"
    };

    $: classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`;
</script>

<button {type} class={classes} {disabled} on:click>
    <slot />
</button>
