package by.gomselmash.app

import androidx.compose.runtime.Composable
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import by.gomselmash.app.screens.CatalogScreen
import by.gomselmash.app.screens.InstructionScreen
import by.gomselmash.app.screens.ScannerScreen
import by.gomselmash.app.screens.ViewerScreen

@Composable
fun AppNavigation() {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = "catalog") {
        composable("catalog") {
            CatalogScreen(
                onNavigateToScanner = { navController.navigate("scanner") },
                onNavigateToViewer = { id -> navController.navigate("viewer/$id") },
                onNavigateToInstruction = { id -> navController.navigate("instruction/$id") }
            )
        }
        composable("scanner") {
            ScannerScreen(
                onScanSuccess = { id ->
                    navController.popBackStack()
                    navController.navigate("viewer/$id")
                },
                onNavigateBack = { navController.popBackStack() }
            )
        }
        composable("viewer/{id}") { backStackEntry ->
            val id = backStackEntry.arguments?.getString("id") ?: ""
            ViewerScreen(
                modelId = id,
                onNavigateBack = { navController.popBackStack() },
                onNavigateToInstruction = { navController.navigate("instruction/$id") }
            )
        }
        composable("instruction/{id}") { backStackEntry ->
            val id = backStackEntry.arguments?.getString("id") ?: ""
            InstructionScreen(
                modelId = id,
                onNavigateBack = { navController.popBackStack() }
            )
        }
    }
}
